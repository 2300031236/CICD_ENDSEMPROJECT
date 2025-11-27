# Step 1: Use Java 17 (standard for Spring Boot)
FROM openjdk:17-jdk-slim

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy the built Jar file into the container
# IMPORTANT: Make sure you have run 'mvn clean install' first to generate this file
COPY target/*.jar app.jar

# Step 4: Expose the backend port (usually 8080)
EXPOSE 8080

# Step 5: Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]