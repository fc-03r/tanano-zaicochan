from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
#ユーザーのの情報を使用したいときに　USERを入れる、タイムゾーンは時間を扱うときに
#ここの内容を書き換えたら必ず、メイクマイブレーションをする必要があるよ！
# Create your models here.
#クラスのルール　最初が大文字以下小文字
class Suppller(models.Model):
    class Meta:
        verbose_name_plural = '物品購入取引先情報'
    #max_length=100→len文字数の最大数、CharField→文字フィールド

    #会社名（改行ポイント）
    name = models.CharField(
        max_length=100,
        verbose_name='会社名'
        )
    
    #会社名ふりがな 
    name_f = models.CharField(
        max_length=100)

    #備考メモ　ブランクとぬるでもおっけーやでの意味
    memo = models.TextField(
        blank=True, 
        null=True,
        verbose_name='備考メモ'
        )

    #作成日
    created_day = models.DateTimeField(
        default=timezone.now,
        verbose_name='作成日'
        )

    

    #仕入先の住所
    address = models.CharField(max_length=200)
    #仕入先の電話番号
    phone_number = models.CharField(max_length=20)
    #仕入先のメールアドレス
    email = models.EmailField()
    #作成日時
    created_at = models.DateTimeField(default=timezone.now)
    #更新日時
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name