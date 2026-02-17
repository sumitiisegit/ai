package com.aihub.repository;

import com.aihub.model.SavedItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SavedItemRepository extends JpaRepository<SavedItem, Long> {

    List<SavedItem> findByUserIdOrderByIdDesc(Long userId);

    List<SavedItem> findByUserIdAndItemTypeOrderByIdDesc(Long userId, String itemType);
}
