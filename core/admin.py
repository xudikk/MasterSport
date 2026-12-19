from django.contrib import admin
from .models import (
    Category,
    Product,
    ProductSize,
    Sport,
    Post,
    Perk,
    Subscribe,
    Basket,
    Order,
    OrderItem,
)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "is_menu", "is_active")
    list_editable = ("is_menu", "is_active")
    prepopulated_fields = {"slug": ("name",)}


class ProductSizeInline(admin.TabularInline):
    model = ProductSize
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "price", "discount", "stock", "is_active")
    list_filter = ("category", "is_active", "tag")
    search_fields = ("name",)
    list_editable = ("price", "discount", "stock", "is_active")
    inlines = [ProductSizeInline]
    fieldsets = (
        (None, {"fields": ("name", "category", "info", "image", "is_active")}),
        ("Narx", {"fields": ("price", "old_price", "discount")}),
        ("Xususiyatlar", {"fields": ("size", "tag", "stock", "rating", "reviews")}),
        ("Specs", {"fields": ("specs_weight", "specs_size", "specs_material")}),
    )


@admin.register(Sport)
class SportAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "is_menu")
    list_editable = ("is_menu",)
    prepopulated_fields = {"slug": ("name",)}
    # filter_horizontal отсюда убрали
    search_fields = ("name",)


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "is_show", "views", "created")
    list_filter = ("is_show", "category")
    search_fields = ("title",)


@admin.register(Perk)
class PerkAdmin(admin.ModelAdmin):
    list_display = ("text", "is_active")
    list_editable = ("is_active",)


@admin.register(Subscribe)
class SubscribeAdmin(admin.ModelAdmin):
    list_display = ("email", "created")
    search_fields = ("email",)


@admin.register(Basket)
class BasketAdmin(admin.ModelAdmin):
    list_display = ("product", "session_key", "quent", "size", "total_price")
    list_filter = ("size",)
    search_fields = ("product__name", "session_key")


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 1
    autocomplete_fields = ["product"]
    readonly_fields = ["total_price"]
    fields = ("product", "size", "quent", "price", "total_price")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "ship", "pay", "total", "created")
    list_filter = ("ship", "pay", "created")
    search_fields = ("name", "phone", "email")
    inlines = [OrderItemInline]
    readonly_fields = ("created",)
