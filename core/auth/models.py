from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, UserManager
from django.db import models



class CustomUserManager(UserManager):
    def create_user(
        self, username, email = ..., password = ..., **extra_fields
    ):
        user = self.model(
        username=username,
        email=email,
        password=password,
        **extra_fields
    )
        user.set_password(str(password))
        user.save()
        return user


    def create_superuser(
        self, username, email = ..., password = ..., **extra_fields
    ):
        extra_fields['is_superuser'] = True
        extra_fields['is_staff'] = True
        return self.create_user(username=username, email=email , password=password, **extra_fields)





class User(AbstractBaseUser, PermissionsMixin):
    username=models.CharField(max_length=50, unique=True)
    email=models.CharField(max_length=80, null=True, blank=True, unique=True)



    is_active = models.BooleanField(default=True)
    is_staff=models.BooleanField(default=False)
    is_superuser=models.BooleanField(default=False)


    USERNAME_FIELD='username'
    REQUIRED_FIELDS = ['email']


    objects = CustomUserManager()