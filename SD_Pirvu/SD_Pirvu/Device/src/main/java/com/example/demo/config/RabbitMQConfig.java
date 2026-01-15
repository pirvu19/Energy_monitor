package com.example.demo.config;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.connection.CachingConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    // numele cozii trebuie sa fie acelasi cu cel folosit in monitoring-service
    public static final String QUEUE_NAME = "data_queue";

    @Bean
    public CachingConnectionFactory connectionFactory() {
        // Atentie: in Docker Compose, numele serviciului este "rabbitmq"
        CachingConnectionFactory factory = new CachingConnectionFactory("rabbitmq");
        factory.setPort(5672);
        factory.setUsername("guest");
        factory.setPassword("guest");
        return factory;
    }

    @Bean
    public Queue queue() {
        // cream coada persistenta (true = salvata pe disk)
        return new Queue(QUEUE_NAME, true);
    }

    @Bean
    public RabbitTemplate rabbitTemplate(CachingConnectionFactory connectionFactory) {
        // injectam connectionFactory-ul pentru a trimite mesaje catre broker
        return new RabbitTemplate(connectionFactory);
    }
}
