FROM maven:3.9.6-eclipse-temurin-17 AS build
COPY src /home/app/src
COPY pom.xml /home/app
RUN mvn -f /home/app/pom.xml clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
COPY --from=build /home/app/target/communication-service-0.0.1-SNAPSHOT.jar /app/communication-service.jar
EXPOSE 8085
ENTRYPOINT ["java", "-jar", "/app/communication-service.jar"]
