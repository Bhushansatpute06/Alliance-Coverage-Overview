package com.alliance.insurance.service;

import com.alliance.insurance.dto.ProfileDTO;
import com.alliance.insurance.dto.ProfileUpdateRequest;
import com.alliance.insurance.entity.User;
import com.alliance.insurance.enums.PolicyStatus;
import com.alliance.insurance.exception.ResourceNotFoundException;
import com.alliance.insurance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public ProfileDTO getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + userId));
        return toDto(user);
    }

    @Transactional
    public ProfileDTO updateProfile(Long userId, ProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + userId));

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setAddressLine(request.getAddressLine());
        user.setCity(request.getCity());
        user.setState(request.getState());
        user.setPostalCode(request.getPostalCode());

        User saved = userRepository.save(user);
        return toDto(saved);
    }

    private ProfileDTO toDto(User user) {
        long activeCount = user.getPolicies().stream()
                .filter(p -> p.getStatus() == PolicyStatus.ACTIVE)
                .count();

        return ProfileDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .avatarInitials(user.getAvatarInitials())
                .memberSince(user.getMemberSince())
                .addressLine(user.getAddressLine())
                .city(user.getCity())
                .state(user.getState())
                .postalCode(user.getPostalCode())
                .activePolicyCount((int) activeCount)
                .build();
    }
}
