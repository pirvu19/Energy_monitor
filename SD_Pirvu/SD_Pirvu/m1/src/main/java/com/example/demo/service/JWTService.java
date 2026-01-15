package com.example.demo.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;


@Service
public class JWTService {

    // citim cheia secreta din application.properties
    @Value("${jwt.secret}")
    private String secretKey;
    public String generateToken(String email, String role, Long userId) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role","ROLE_" + role);
        claims.put("userId", userId);

        return Jwts.builder()
                .claims()
                .add(claims)
                .subject(email)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10)) // 10 ore
                .and()
                .signWith(getSignKey())  // ✅ folosește metoda ta
                .compact();
    }


    private SecretKey getSignKey() {
        byte[] keyBytes = io.jsonwebtoken.io.Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }



    // extrage adresa de email (subject-ul) din token
    public String extractUserName(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    // extrage un claim generic
    private <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    // parseaza toate informatiile din token
    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSignKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // verifica daca tokenul e valid si apartine acelui user
    public boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractUserName(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    // verifica expirarea tokenului
    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    // extrage data de expirare
    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }
    @PostConstruct
    public void logSecretKey() {
        System.out.println("🔑 JWT_SECRET in " + getClass().getSimpleName() + ": " + secretKey);
    }

}
