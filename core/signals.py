from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings
import requests

from .models import Category, Product, Order, OrderItem


def send_telegram(message):

    token = getattr(settings, "TG_TOKEN", None)

    if not token:
        return
    for uid in 727652365:

        url = f"https://api.telegram.org/bot{token}/sendMessage?chat_id={uid}&text={message}&parse_mode=HTML"
        requests.get(url)


@receiver(post_save, sender=Category)
def category_signal(sender, created, instance, *args, **kwargs):

    if created:

        message = (
            f"Yangi Kategoriya Qo'shildi\n"
            f"Nomi: <b>{instance.name}</b>\n"
            f"Slug: <b>{instance.slug}</b>\n"
            f"Menu Holati: <b>{'✅Menuda korinadi' if instance.is_menu else '❌Korinmaydi'}</b>"
        )
        send_telegram(message)


@receiver(post_save, sender=Product)
def product_signal(sender, created, instance, *args, **kwargs):

    if created:

        message = (
            f"Yangi Mahsulot Qo'shildi\n"
            f"Nomi: <b>{instance.name}</b>\n"
            f"Narxi: <b>{instance.get_price()} so'm</b>\n"
            f"Kategoriya: <b>{instance.category.name}</b>"
        )
        send_telegram(message)


@receiver(post_save, sender=OrderItem)
def recalc_order_total(sender, instance, created, *args, **kwargs):
    order = instance.order
    total = sum(i.total_price for i in order.items.all())
    if order.total != total:
        Order.objects.filter(pk=order.pk).update(total=total)


@receiver(post_save, sender=Order)
def order_signal(sender, created, instance, *args, **kwargs):

    if created:
        message = (
            f"Yangi Buyurtma Qabul Qilindi\n"
            f"Raqami: <b>#{instance.id}</b>\n"
            f"Mijoz: <b>{instance.name}</b>\n"
            f"Telefon: <b>{instance.phone}</b>\n"
            f"Jami: <b>{instance.total} so'm</b>"
        )
        send_telegram(message)
