# Folosim imaginea oficiala OpenJDK 17
FROM eclipse-temurin:17-jdk-jammy

# Setam directorul de lucru
WORKDIR /app

# Copiem fisierul .war generat de Maven
COPY target/*.war app.war

# Expunem portul pe care ruleaza aplicatia
EXPOSE 8081

# Comanda de pornire a aplicatiei
ENTRYPOINT ["java", "-jar", "app.war"]

ENV SPRING_PROFILES_ACTIVE=docker
