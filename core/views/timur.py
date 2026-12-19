from django.shortcuts import render


# def login, account, cart

def account(request):
    ctx={}
    return render(request,'account.html', ctx)