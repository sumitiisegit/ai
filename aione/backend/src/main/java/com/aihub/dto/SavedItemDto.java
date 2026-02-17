package com.aihub.dto;

public class SavedItemDto {

    private Long id;
    private Long userId;
    private String itemType;
    private String itemIdOrUrl;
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
