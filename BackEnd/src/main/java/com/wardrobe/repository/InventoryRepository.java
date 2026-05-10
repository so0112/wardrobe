package com.wardrobe.repository;

import com.wardrobe.entity.InventoryItem;
import com.wardrobe.entity.InventoryStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InventoryRepository extends JpaRepository<InventoryItem, Long> {
    List<InventoryItem> findByStatus(InventoryStatus status);
    boolean existsByCode(String code);
}
