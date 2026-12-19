from django.shortcuts import render  # render funksiyasini import qilamiz

def index(request):
    ctx = {}
    return render(request, 'index.html', ctx)


def shop(request):
    tag = request.GET.get('tag')

   
    ctx = {
        'tag': tag,
    }
    return render(request, 'shop.html', ctx)

def product(request):
    product_id = request.GET.get('id')

    ctx = {
        'product_id': product_id,
    }
    return render(request, 'product.html', ctx)
