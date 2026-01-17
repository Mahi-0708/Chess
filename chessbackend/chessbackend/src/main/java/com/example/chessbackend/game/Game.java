package com.example.chessbackend.game;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "game")
public class Game {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // ✅ MUST BE IDENTITY
    private Long id;

    @Column(unique = true, nullable = false)
    private String code;

    private String whitePlayer;
    private String blackPlayer;

    @Enumerated(EnumType.STRING)
    private GameStatus status;

    @Enumerated(EnumType.STRING)
    private GameType type;

    @Builder.Default
    @Column(nullable = false)
    private Boolean drawOffered = false;

    private String winner;
}
