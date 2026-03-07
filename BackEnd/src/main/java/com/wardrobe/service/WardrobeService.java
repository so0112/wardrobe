package com.wardrobe.service;

import com.wardrobe.dto.request.ClothingItemRequest;
import com.wardrobe.dto.response.ClothingItemResponse;
import com.wardrobe.entity.ClothingItem;
import com.wardrobe.entity.User;
import com.wardrobe.repository.ClothingItemRepository;
import com.wardrobe.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WardrobeService {

    private final ClothingItemRepository clothingItemRepository;
    private final UserRepository userRepository;

    public List<ClothingItemResponse> getItems(String email, String category) {
        User user = getUser(email);
        List<ClothingItem> items = (category != null && !category.isBlank())
                ? clothingItemRepository.findByUserIdAndCategory(user.getId(), category)
                : clothingItemRepository.findByUserId(user.getId());
        return items.stream().map(ClothingItemResponse::from).collect(Collectors.toList());
    }

    public ClothingItemResponse addItem(String email, ClothingItemRequest request) {
        User user = getUser(email);
        ClothingItem item = ClothingItem.builder()
                .name(request.getName())
                .category(request.getCategory())
                .color(request.getColor())
                .brand(request.getBrand())
                .size(request.getSize())
                .imageUrl(request.getImageUrl())
                .notes(request.getNotes())
                .user(user)
                .build();
        return ClothingItemResponse.from(clothingItemRepository.save(item));
    }

    public ClothingItemResponse updateItem(String email, Long itemId, ClothingItemRequest request) {
        User user = getUser(email);
        ClothingItem item = clothingItemRepository.findById(itemId)
                .orElseThrow(() -> new IllegalArgumentException("아이템을 찾을 수 없습니다."));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new SecurityException("권한이 없습니다.");
        }

        item.setName(request.getName());
        item.setCategory(request.getCategory());
        item.setColor(request.getColor());
        item.setBrand(request.getBrand());
        item.setSize(request.getSize());
        item.setImageUrl(request.getImageUrl());
        item.setNotes(request.getNotes());

        return ClothingItemResponse.from(clothingItemRepository.save(item));
    }

    public void deleteItem(String email, Long itemId) {
        User user = getUser(email);
        ClothingItem item = clothingItemRepository.findById(itemId)
                .orElseThrow(() -> new IllegalArgumentException("아이템을 찾을 수 없습니다."));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new SecurityException("권한이 없습니다.");
        }

        clothingItemRepository.delete(item);
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("사용자를 찾을 수 없습니다."));
    }
}
