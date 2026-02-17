package com.aihub.service;

import com.aihub.dto.SavedItemDto;
import com.aihub.dto.UserProfileDto;
import com.aihub.model.SavedItem;
import com.aihub.model.User;
import com.aihub.repository.SavedItemRepository;
import com.aihub.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class UserProfileService {

    private final UserRepository userRepository;
    private final SavedItemRepository savedItemRepository;

    public UserProfileService(UserRepository userRepository, SavedItemRepository savedItemRepository) {
        this.userRepository = userRepository;
        this.savedItemRepository = savedItemRepository;
    }

    public UserProfileDto getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("User not found: " + userId));
        return toProfileDto(user);
    }

    public UserProfileDto updateProfile(Long userId, UserProfileDto dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("User not found: " + userId));
        if (dto.getName() != null) {
            user.setName(dto.getName());
        }
        if (dto.getEmail() != null) {
            user.setEmail(dto.getEmail());
        }
        if (dto.getSegment() != null) {
            user.setSegment(dto.getSegment());
        }
        if (dto.getInterests() != null) {
            user.setInterests(dto.getInterests());
        }
        if (dto.getTimeCommitment() != null) {
            user.setTimeCommitment(dto.getTimeCommitment());
        }
        userRepository.save(user);
        return toProfileDto(user);
    }

    public List<SavedItemDto> getSavedItems(Long userId) {
        return savedItemRepository.findByUserIdOrderByIdDesc(userId).stream()
                .map(this::toSavedItemDto)
                .collect(Collectors.toList());
    }

    public SavedItemDto saveItem(Long userId, String itemType, String itemIdOrUrl, String title) {
        SavedItem item = new SavedItem();
        item.setUserId(userId);
        item.setItemType(itemType);
        item.setItemIdOrUrl(itemIdOrUrl);
        item.setTitle(title);
        item = savedItemRepository.save(item);
        return toSavedItemDto(item);
    }

    public void deleteSavedItem(Long userId, Long itemId) {
        SavedItem item = savedItemRepository.findById(itemId)
                .orElseThrow(() -> new NoSuchElementException("Saved item not found"));
        if (!item.getUserId().equals(userId)) {
            throw new IllegalArgumentException("Not your saved item");
        }
        savedItemRepository.delete(item);
    }

    private UserProfileDto toProfileDto(User u) {
        UserProfileDto dto = new UserProfileDto();
        dto.setId(u.getId());
        dto.setEmail(u.getEmail());
        dto.setName(u.getName());
        dto.setSegment(u.getSegment());
        dto.setInterests(u.getInterests());
        dto.setTimeCommitment(u.getTimeCommitment());
        return dto;
    }

    private SavedItemDto toSavedItemDto(SavedItem s) {
        SavedItemDto dto = new SavedItemDto();
        dto.setId(s.getId());
        dto.setUserId(s.getUserId());
        dto.setItemType(s.getItemType());
        dto.setItemIdOrUrl(s.getItemIdOrUrl());
        dto.setTitle(s.getTitle());
        return dto;
    }
}
