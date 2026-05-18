package com.wardrobe.service;

import com.wardrobe.dto.request.OutfitRequest;
import com.wardrobe.dto.response.OutfitResponse;
import com.wardrobe.entity.ClothingItem;
import com.wardrobe.entity.Outfit;
import com.wardrobe.entity.User;
import com.wardrobe.repository.ClothingItemRepository;
import com.wardrobe.repository.OutfitRepository;
import com.wardrobe.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OutfitService {

    private final OutfitRepository outfitRepository;
    private final ClothingItemRepository clothingItemRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<OutfitResponse> getOutfits(String email) {
        User user = getUser(email);
        return outfitRepository.findByUserIdOrderByOutfitNumberAsc(user.getId())
                .stream()
                .map(OutfitResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public OutfitResponse createOutfit(String email, OutfitRequest request) {
        User user = getUser(email);

        List<ClothingItem> items = clothingItemRepository.findAllById(request.getClothingItemIds());
        items.forEach(item -> {
            if (!item.getUser().getId().equals(user.getId())) {
                throw new SecurityException("권한이 없습니다.");
            }
        });

        int nextNumber = outfitRepository.findMaxOutfitNumberByUserId(user.getId()) + 1;

        Outfit outfit = Outfit.builder()
                .outfitNumber(nextNumber)
                .name("착장 " + nextNumber)
                .user(user)
                .clothingItems(items)
                .build();

        return OutfitResponse.from(outfitRepository.save(outfit));
    }

    @Transactional
    public void deleteOutfit(String email, Long outfitId) {
        User user = getUser(email);
        Outfit outfit = outfitRepository.findByIdAndUserId(outfitId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("착장을 찾을 수 없습니다."));
        outfitRepository.delete(outfit);
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("사용자를 찾을 수 없습니다."));
    }
}
