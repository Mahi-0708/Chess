package com.example.chessbackend.game;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/game")
@RequiredArgsConstructor
public class GameController {

    private final GameService gameService;

    @PostMapping("/create")
    public Game createGame(Authentication authentication) {
        return gameService.createGame(authentication.getName());
    }

    @PostMapping("/join/{code}")
    public Game joinGame(
            @PathVariable String code,
            Authentication authentication
    ) {
        return gameService.joinGame(code, authentication.getName());
    }

    @GetMapping("/{code}")
    public Game getGame(@PathVariable String code) {
        return gameService.getGame(code);
    }
}
