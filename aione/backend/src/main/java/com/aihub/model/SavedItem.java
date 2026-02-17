package com.aihub.model;

import javax.persistence.*;

@Entity
@Table(name = "saved_items")
public class SavedItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    /**
     * course, tool, game, news, research
     */
    @Column(name = "item_type", nullable = false)
    private String itemType;

    /**
     * Internal item id or external URL
     */
    @Column(name = "item_id_or_url", nullable = false, length = 2000)
    private String itemIdOrUrl;

    @Column(name = "title", length = 500)
    private String title;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public String getItemIdOrUrl() {
        return itemIdOrUrl;
    }

    public void setItemIdOrUrl(String itemIdOrUrl) {
        this.itemIdOrUrl = itemIdOrUrl;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }
}
