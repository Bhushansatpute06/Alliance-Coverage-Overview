package com.alliance.insurance.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProfileDTO {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String avatarInitials;
    private LocalDate memberSince;
    private String addressLine;
    private String city;
    private String state;
    private String postalCode;
    private int activePolicyCount;
}
