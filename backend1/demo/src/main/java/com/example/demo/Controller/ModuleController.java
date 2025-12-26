package com.example.demo.Controller;

import java.security.Principal;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Entity.Module;
import com.example.demo.Entity.users;
import com.example.demo.Repository.RepositoryUser;

import com.example.demo.Service.ModuleService;

import lombok.RequiredArgsConstructor;
@RestController
@RequiredArgsConstructor
public class ModuleController {

    private final ModuleService moduleService;
    private final RepositoryUser userRepository;

    // ==========================
    // 👨‍🎓 ETUDIANT
    // ==========================
    @GetMapping("/etudiant/modules")
    public List<Module> getAllModules() {
        return moduleService.getAllModules();
    }

    // ==========================
    // 👨‍🏫 PROF
    // ==========================
    @PostMapping("/prof/modules")
    public Module addModule(@RequestBody Module module, Principal principal) {

        users prof = userRepository.findByNom(principal.getName())
                .orElseThrow(() -> new RuntimeException("Prof non trouvé"));

        return moduleService.addModule(module, prof);
    }

    @GetMapping("/prof/modules")
    public List<Module> getMyModules(Principal principal) {

        users prof = userRepository.findByNom(principal.getName())
                .orElseThrow(() -> new RuntimeException("Prof non trouvé"));

        return moduleService.getModulesByProf(prof);
    }

    @PutMapping("/prof/modules/{id}")
    public Module updateModule(@PathVariable Long id,
                               @RequestBody Module module,
                               Principal principal) {

        users prof = userRepository.findByNom(principal.getName())
                .orElseThrow(() -> new RuntimeException("Prof non trouvé"));

        return moduleService.updateModule(id, module, prof);
    }

    @DeleteMapping("/prof/modules/{id}")
    public void deleteModule(@PathVariable Long id, Principal principal) {

        users prof = userRepository.findByNom(principal.getName())
                .orElseThrow(() -> new RuntimeException("Prof non trouvé"));

        moduleService.deleteModule(id, prof);
    }
}
