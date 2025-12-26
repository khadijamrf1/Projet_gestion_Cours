package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.Entity.Module;
import com.example.demo.Entity.users;
import com.example.demo.Repository.RepositoryModule;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ModuleService {

    private final RepositoryModule moduleRepository;

    public Module addModule(Module module, users prof) {
        module.setProfesseur(prof);
        return moduleRepository.save(module);
    }

    public List<Module> getAllModules() {
        return moduleRepository.findAll();
    }

    public List<Module> getModulesByProf(users prof) {
        return moduleRepository.findByProfesseur(prof);
    }

    public Module updateModule(Long id, Module updatedModule, users prof) {
        Module module = moduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Module non trouvé"));

        if (!module.getProfesseur().getId().equals(prof.getId())) {
            throw new RuntimeException("Accès refusé");
        }

        module.setName(updatedModule.getName());
        module.setDescription(updatedModule.getDescription());
        return moduleRepository.save(module);
    }

    public void deleteModule(Long id, users prof) {
        Module module = moduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Module non trouvé"));

        if (!module.getProfesseur().getId().equals(prof.getId())) {
            throw new RuntimeException("Accès refusé");
        }

        moduleRepository.delete(module);
    }
}

