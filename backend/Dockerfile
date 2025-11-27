# --- Stage 1: Build the WAR ---
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# Build the WAR file
RUN mvn clean package -DskipTests

# --- Stage 2: Run the WAR ---
FROM eclipse-temurin:17-jdk-jammy
WORKDIR /app
# CHANGED: Copy the WAR file instead of JAR
COPY --from=build /app/target/*.war app.war

EXPOSE 8080
# Spring Boot WARs can still be run with java -jar
ENTRYPOINT ["java", "-jar", "app.war"]