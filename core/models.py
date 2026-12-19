from django.db import models
from django.utils.text import slugify

TAG_CHOICES = [
    ("", "— yo'q —"),
    ("hit", "Xit"),
    ("new", "Yangi"),
    ("sale", "Chegirma"),
]

SIZE_CHOICES = [
    ("37", "37"),
    ("38", "38"),
    ("39", "39"),
    ("40", "40"),
    ("41", "41"),
    ("42", "42"),
    ("43", "43"),
    ("44", "44"),
    ("45", "45"),
    ("S", "S"),
    ("M", "M"),
    ("L", "L"),
    ("XL", "XL"),
    ("XXL", "XXL"),
]


class Category(models.Model):
    name = models.CharField(max_length=55, verbose_name="Kategoriya nomi")
    slug = models.SlugField(max_length=55, blank=True, verbose_name="Slug")
    image = models.ImageField(
        upload_to="category/", null=True, blank=True, verbose_name="Image"
    )
    is_menu = models.BooleanField(default=True, verbose_name="Show Menu")
    is_active = models.BooleanField(default=True, verbose_name="Is Active")

    class Meta:
        verbose_name = "Kategoriya"
        verbose_name_plural = "Kategoriyalar"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def products_count(self):
        return self.mahsulotlar.count()


class Product(models.Model):
    name = models.CharField(max_length=128, verbose_name="Mahsulot nomi")
    price = models.PositiveIntegerField(verbose_name="Narx (so'm)")
    old_price = models.PositiveIntegerField(
        null=True, blank=True, verbose_name="Eski narx (so'm)"
    )
    discount = models.PositiveSmallIntegerField(default=0, verbose_name="Chegirma (%)")
    is_active = models.BooleanField(default=True, verbose_name="Is Active")
    info = models.TextField(
        verbose_name="Tavsif", help_text="Product haqida tolliq text."
    )
    image = models.ImageField(
        upload_to="product/", null=True, blank=True, verbose_name="Image"
    )
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="mahsulotlar",
        verbose_name="Kategoriya",
    )
    size = models.CharField(
        max_length=20, choices=SIZE_CHOICES, blank=True, verbose_name="O'lcham"
    )
    tag = models.CharField(
        max_length=20, choices=TAG_CHOICES, blank=True, verbose_name="Teg"
    )
    specs_weight = models.CharField(
        max_length=50, blank=True, verbose_name="Og'irligi", default="265 g"
    )
    specs_size = models.CharField(
        max_length=50, blank=True, verbose_name="O'lchami", default="183 × 61 sm"
    )
    specs_material = models.CharField(
        max_length=50, blank=True, verbose_name="Material", default="Poliester"
    )
    stock = models.PositiveSmallIntegerField(default=0, verbose_name="Zaxirada (dona)")
    rating = models.FloatField(
        default=0, verbose_name="Reyting", help_text="0 dan 5 gacha."
    )
    reviews = models.PositiveIntegerField(default=0, verbose_name="Sharhlar soni")

    class Meta:
        verbose_name = "Mahsulot"
        verbose_name_plural = "Mahsulotlar"

    def __str__(self):
        return self.name

    def get_int_price(self):
        return int(self.price * (1 - self.discount / 100))

    def get_price(self):
        return f"{self.get_int_price():,}"

    def get_old_price(self):
        return f"{self.old_price:,}" if self.old_price else "-"


class ProductSize(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="sizes",
        verbose_name="Mahsulot",
    )
    value = models.CharField(max_length=20, verbose_name="O'lcham")

    class Meta:
        verbose_name = "Mahsulot o'lchami"
        verbose_name_plural = "Mahsulot o'lchamlari"
        unique_together = ("product", "value")

    def __str__(self):
        return f"{self.product.name} — {self.value}"


class Sport(models.Model):
    name = models.CharField(max_length=56, verbose_name="Sport turi nomi")
    slug = models.SlugField(max_length=56, blank=True, verbose_name="Slug")
    image = models.ImageField(
        upload_to="sport/", null=True, blank=True, verbose_name="Image"
    )
    is_menu = models.BooleanField(default=True, verbose_name="Show Menu")
    products = models.ManyToManyField(
        Product,
        related_name="sportlar",
        blank=True,
        verbose_name="Mahsulotlar",
    )

    class Meta:
        verbose_name = "Sport Turi"
        verbose_name_plural = "Sport Turlari"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Post(models.Model):
    title = models.CharField(max_length=256, verbose_name="Sarlavha")
    short_description = models.TextField(verbose_name="Qisqacha")
    description = models.TextField(verbose_name="To'liq matn")
    image = models.ImageField(
        upload_to="post/", null=True, blank=True, verbose_name="Image"
    )
    is_show = models.BooleanField(default=True, verbose_name="Ko'rsatish")
    category = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        verbose_name="Kategoriya",
    )
    views = models.PositiveIntegerField(default=0, editable=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Yangilik"
        verbose_name_plural = "Yangiliklar"

    def __str__(self):
        return self.title


class Perk(models.Model):
    text = models.CharField(max_length=100, verbose_name="Swiper Lenta")
    is_active = models.BooleanField(default=True, verbose_name="Is Active")

    class Meta:
        verbose_name = "Swiper Lenta"
        verbose_name_plural = "Swiper Lentalar"

    def __str__(self):
        return self.text


class Subscribe(models.Model):
    email = models.EmailField(verbose_name="Email")
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Subscribe"
        verbose_name_plural = "Subscribers"

    def __str__(self):
        return self.email


class Basket(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="savatdagi",
        verbose_name="Mahsulot",
    )
    session_key = models.CharField(max_length=64, db_index=True, blank=True, default="")
    quent = models.PositiveSmallIntegerField(default=1, verbose_name="Soni")
    size = models.CharField(max_length=20, blank=True, verbose_name="O'lcham")
    original_price = models.PositiveIntegerField(default=0)
    total_price = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Savat"
        verbose_name_plural = "Savat"

    def __str__(self):
        return f"{self.product.name} | {self.total_price}"

    def save(self, *args, **kwargs):
        self.total_price = self.quent * self.product.get_int_price()
        self.original_price = self.quent * self.product.price
        return super().save(*args, **kwargs)


class Order(models.Model):
    SHIP_CHOICES = [("courier", "Kuryer"), ("pickup", "Do'kondan olib ketish")]
    PAY_CHOICES = [("cash", "Naqd"), ("card", "Karta"), ("split", "Muddatli to'lov")]

    name = models.CharField(max_length=55, verbose_name="Mijoz ismi")
    phone = models.CharField(max_length=20, verbose_name="Telefon")
    email = models.EmailField(blank=True, verbose_name="Email")
    ship = models.CharField(
        max_length=20, choices=SHIP_CHOICES, default="courier", verbose_name="Yetkazish"
    )
    region = models.CharField(max_length=100, blank=True, verbose_name="Viloyat")
    address = models.CharField(max_length=255, blank=True, verbose_name="Manzil")
    store = models.CharField(max_length=56, blank=True, verbose_name="Do'kon")
    pay = models.CharField(
        max_length=20, choices=PAY_CHOICES, default="cash", verbose_name="To'lov"
    )
    months = models.PositiveSmallIntegerField(default=6, verbose_name="Muddat (oy)")
    note = models.TextField(blank=True, verbose_name="Izoh")
    total = models.PositiveIntegerField(default=0, verbose_name="Jami")
    created = models.DateTimeField(auto_now_add=True, verbose_name="Yaratilgan")

    class Meta:
        verbose_name = "Buyurtma"
        verbose_name_plural = "Buyurtmalar"

    def __str__(self):
        return f"{self.name} | {self.phone}"


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name="items", verbose_name="Buyurtma"
    )
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, verbose_name="Mahsulot"
    )
    size = models.ForeignKey(
        ProductSize,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="order_items",
        verbose_name="O'lcham",
    )
    quent = models.PositiveSmallIntegerField(default=1, verbose_name="Soni")
    price = models.PositiveIntegerField(verbose_name="Narx", blank=True, null=True)
    total_price = models.PositiveIntegerField(default=0, verbose_name="Jami")

    class Meta:
        verbose_name = "Элемент заказа"
        verbose_name_plural = "Элементы заказа"

    def __str__(self):
        return f"{self.product.name} x{self.quent}"

    def save(self, *args, **kwargs):
        if not self.price:
            self.price = self.product.get_int_price()
        self.total_price = self.quent * self.price
        return super().save(*args, **kwargs)
