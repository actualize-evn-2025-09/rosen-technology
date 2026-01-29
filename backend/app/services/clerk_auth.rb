class ClerkAuth
  JWKS_CACHE_KEY = "clerk_jwks"
  JWKS_CACHE_TTL = 1.hour

  class << self
    def verify(token)
      return nil if token.blank?

      # In test/development, allow test tokens
      if (Rails.env.test? || Rails.env.development?) && token.start_with?("test_token_")
        return handle_test_token(token)
      end

      # Skip verification if CLERK_JWKS_URL not configured (dev mode)
      unless jwks_url.present?
        Rails.logger.warn("CLERK_JWKS_URL not configured - skipping JWT verification")
        return nil
      end

      jwks = fetch_jwks
      return nil if jwks.nil?

      decoded = JWT.decode(token, nil, true, {
        algorithms: ["RS256"],
        jwks: jwks
      })

      decoded.first
    rescue JWT::DecodeError => e
      Rails.logger.warn("JWT decode error: #{e.message}")
      nil
    rescue JWT::ExpiredSignature
      Rails.logger.debug("JWT token expired")
      nil
    end

    private

    def fetch_jwks
      # Try cache first
      cached = Rails.cache.read(JWKS_CACHE_KEY)
      return cached if cached.present?

      # Fetch from Clerk
      uri = jwks_url
      return nil unless uri

      response = HTTParty.get(uri, timeout: 5)

      if response.success?
        jwks = response.parsed_response
        Rails.cache.write(JWKS_CACHE_KEY, jwks, expires_in: JWKS_CACHE_TTL)
        jwks
      else
        Rails.logger.error("Failed to fetch Clerk JWKS: #{response.code}")
        nil
      end
    rescue HTTParty::Error, Timeout::Error => e
      Rails.logger.error("Error fetching Clerk JWKS: #{e.message}")
      nil
    end

    def jwks_url
      # Direct JWKS URL takes priority
      jwks = ENV.fetch("CLERK_JWKS_URL", nil)
      return jwks if jwks.present?

      # Try to derive from CLERK_ISSUER
      issuer = ENV.fetch("CLERK_ISSUER", nil)
      if issuer.present?
        return "#{issuer}/.well-known/jwks.json"
      end

      # Try to derive from CLERK_SECRET_KEY (format: sk_test_xxx or sk_live_xxx)
      secret_key = ENV.fetch("CLERK_SECRET_KEY", nil)
      if secret_key.present?
        # Extract instance ID from secret key - this is a simplified approach
        # For production, you should set CLERK_JWKS_URL explicitly
        # Format the JWKS URL using the Clerk frontend API
        publishable_key = ENV.fetch("CLERK_PUBLISHABLE_KEY", nil)
        if publishable_key.present?
          # Extract clerk instance from publishable key (pk_test_xxx or pk_live_xxx)
          # The instance ID is embedded in the key
          match = publishable_key.match(/pk_(test|live)_([a-zA-Z0-9]+)/)
          if match
            instance_id = match[2]
            # Decode the base64 instance ID to get the clerk frontend API URL
            begin
              decoded = Base64.decode64(instance_id)
              if decoded.include?("clerk")
                return "https://#{decoded}/.well-known/jwks.json"
              end
            rescue
              # Fall through to nil
            end
          end
        end
      end

      nil
    end

    def handle_test_token(token)
      user_id = token.gsub("test_token_", "")
      user = User.find_by(id: user_id)

      if user
        {
          "sub" => user.clerk_id || "test_clerk_#{user.id}",
          "email" => user.email,
          "first_name" => user.first_name,
          "last_name" => user.last_name
        }
      end
    end
  end
end
