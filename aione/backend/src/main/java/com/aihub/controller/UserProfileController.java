package com.aihub.controller;

import com.aihub.dto.SavedItemDto;
import com.aihub.dto.UserProfileDto;
import com.aihub.service.UserProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/profile")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://127.0.0.1:5173", "http://127.0.0.1:5177" })
public class UserProfileController {

    private final UserProfileService profileService;

    public UserProfileController(UserProfileService profileService) {
        this.profileService = profileService;
    }

    /**
     * Get user profile. For prototype use userId=1.
     */
    @GetMapping("/{userId}")
    public ResponseEntity<UserProfileDto> getProfile(@PathVariable Long userId) {
        try {
            UserProfileDto profile = profileService.getProfile(userId);
            return ResponseEntity.ok(profile);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{userId}")
    public ResponseEntity<UserProfileDto> updateProfile(
            @PathVariable Long userId,
            @RequestBody UserProfileDto dto) {
        try {
            UserProfileDto updated = profileService.updateProfile(userId, dto);
            return ResponseEntity.ok(updated);
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{userId}/saved")
    public ResponseEntity<List<SavedItemDto>> getSavedItems(@PathVariable Long userId) {
        List<SavedItemDto> items = profileService.getSavedItems(userId);
        return ResponseEntity.ok(items);
    }

    @PostMapping("/{userId}/saved")
    public ResponseEntity<SavedItemDto> saveItem(
            @PathVariable Long userId,
            @RequestParam String itemType,
            @RequestParam String itemIdOrUrl,
            @RequestParam(required = false) String title) {
        SavedItemDto saved = profileService.saveItem(userId, itemType, itemIdOrUrl, title != null ? title : "");
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{userId}/saved/{itemId}")
    public ResponseEntity<Void> deleteSavedItem(@PathVariable Long userId, @PathVariable Long itemId) {
        try {
            profileService.deleteSavedItem(userId, itemId);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
