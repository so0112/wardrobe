package com.wardrobe.repository;

import com.wardrobe.entity.Outfit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface OutfitRepository extends JpaRepository<Outfit, Long> {

    List<Outfit> findByUserIdOrderByOutfitNumberAsc(Long userId);

    @Query("SELECT COALESCE(MAX(o.outfitNumber), 0) FROM Outfit o WHERE o.user.id = :userId")
    Integer findMaxOutfitNumberByUserId(@Param("userId") Long userId);

    Optional<Outfit> findByIdAndUserId(Long id, Long userId);
}
