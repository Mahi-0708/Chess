package com.example.chessbackend.game;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GameService {

    private final GameRepository gameRepository;

    public Game createGame(String username) {

        Game game = Game.builder()
                .code(UUID.randomUUID().toString().substring(0, 6))
                .whitePlayer(username)
                .status(GameStatus.WAITING)
                .type(GameType.FRIEND)
                .build();

        return gameRepository.save(game); // ✅ Hibernate generates ID
    }

    public Game joinGame(String code, String username) {

        Game game = gameRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Game not found"));

        if (game.getBlackPlayer() != null) {
            throw new RuntimeException("Game already full");
        }

        game.setBlackPlayer(username);
        game.setStatus(GameStatus.STARTED);

        return gameRepository.save(game);
    }

    public Game getGame(String code) {
        return gameRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Game not found"));
    }

    private String generateCode() {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        StringBuilder code = new StringBuilder();
        Random r = new Random();

        for (int i = 0; i < 6; i++) {
            code.append(chars.charAt(r.nextInt(chars.length())));
        }
        return code.toString();
    }
}
