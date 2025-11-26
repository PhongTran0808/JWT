package vn.iotstar.jwt.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/")
public class AuthController {

    @GetMapping("login")
    public String index() {
        // Trả về view login.html
        return "login";
    }

    @GetMapping("user/profile")
    public String profile() {
        // Trả về view profile.html
        return "profile";
    }
}