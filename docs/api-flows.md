# API Flows (Etab-Etab) – Multi-tenant Trade System

Bu sənəd bütün səhifələr üzrə API-ləri “etab-etab” göstərir: hansı əməliyyat üçün hansı endpoint çağrılır, hansı başlıqlar (headers) lazımdır, body-də nə göndərilir və cavab necə olur. Bütün cavablar standart formadadır: `{ success, message, data }` və `message` hər zaman Azərbaycanca olur.

Qeyd:
- Auth (register, login) üçün Authorization header tələb olunmur.
- Digər bütün endpointlər üçün header-da `Authorization: Bearer <JWT>` tələb olunur.
- Body JSON göndərilən bütün sorğularda `Content-Type: application/json` verilməlidir.

## 0) Auth (Qlobal DB)

### Etab: İstifadəçi qeydiyyatı
- Method: POST
- URL: `/api/v1/auth/register`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "username": "",
  "password": "",
  "confirmPassword": ""
}
```
- Response (201):
```json
{
  "success": true,
  "message": "İstifadəçi uğurla qeydiyyatdan keçdi.",
  "data": {
    "user": {
      "user_id": 2,
      "username": "testuser",
      "db_name": "tenant_2_testuser"
    },
    "token": "JWT_TOKEN"
  }
}
```

### Etab: Sistemə giriş (login)
- Method: POST
- URL: `/api/v1/auth/login`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "username": "",
  "password": ""
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Giriş uğurla tamamlandı.",
  "data": {
    "user": {
      "user_id": 2,
      "username": "testuser",
      "db_name": "tenant_2_testuser"
    },
    "token": "JWT_TOKEN"
  }
}
```

---

## 1) Müştərilər (Customers) – Tenant DB

### Etab: Siyahını gətir (List)
- Method: GET
- URL: `/api/v1/customers`
- Headers: `Authorization: Bearer <JWT>`
- Response (200):
```json
{
  "success": true,
  "message": "Müştərilər uğurla gətirildi.",
  "data": [
    {
      "customer_id": 1,
      "full_name": "Rəşad Əliyev",
      "phone": "+994501112233",
      "whatsapp": "+994501112233",
      "created_at": "2025-11-13T18:30:00.000Z"
    }
  ]
}
```

### Etab: Yarat (Create)
- Method: POST
- URL: `/api/v1/customers`
- Headers: `Authorization: Bearer <JWT>`, `Content-Type: application/json`
- Body:
```json
{
  "full_name": "",
  "phone": "",
  "whatsapp": ""
}
```
- Response (201):
```json
{
  "success": true,
  "message": "Müştəri uğurla yaradıldı.",
  "data": {
    "customer_id": 2,
    "full_name": "Elvin Quliyev",
    "phone": "+994558887766",
    "whatsapp": "+994558887766"
  }
}
```

### Etab: Detala bax (Get by id)
- Method: GET
- URL: `/api/v1/customers/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Müştəri uğurla gətirildi.",
  "data": {
    "customer_id": 1,
    "full_name": "Rəşad Əliyev",
    "phone": "+994501112233",
    "whatsapp": "+994501112233",
    "created_at": "2025-11-13T18:30:00.000Z"
  }
}
```

### Etab: Redaktə et (Update)
- Method: PUT
- URL: `/api/v1/customers/:id`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "full_name": "",
  "phone": "",
  "whatsapp": ""
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Müştəri uğurla yeniləndi.",
  "data": {
    "customer_id": 1,
    "full_name": "Rəşad Əliyev (redaktə)",
    "phone": "+994501112233",
    "whatsapp": "+994501112233"
  }
}
```

### Etab: Sil (Delete)
- Method: DELETE
- URL: `/api/v1/customers/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Müştəri uğurla silindi.",
  "data": null
}
```

---

## 2) Satıcılar (Salespeople) – Tenant DB

### Etab: Siyahını gətir
- GET `/api/v1/salespeople`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satıcılar uğurla gətirildi.",
  "data": [
    {
      "salesperson_id": 1,
      "full_name": "Kamran Məmmədov",
      "phone": "+994553334455",
      "shop_name": "Sədərək Stand 12",
      "whatsapp": "+994553334455",
      "created_at": "2025-11-13T18:25:00.000Z"
    }
  ]
}
```

### Etab: Yarat
- POST `/api/v1/salespeople`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "full_name": "",
  "phone": "",
  "shop_name": "",
  "whatsapp": ""
}
```
- Response (201):
```json
{
  "success": true,
  "message": "Satıcı uğurla yaradıldı.",
  "data": {
    "salesperson_id": 2,
    "full_name": "Aynurə Vəliyeva",
    "phone": "+994509998877",
    "shop_name": "Binə Stand 5",
    "whatsapp": "+994509998877"
  }
}
```

### Etab: Detal (Get)
- GET `/api/v1/salespeople/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satıcı uğurla gətirildi.",
  "data": {
    "salesperson_id": 1,
    "full_name": "Kamran Məmmədov",
    "phone": "+994553334455",
    "shop_name": "Sədərək Stand 12",
    "whatsapp": "+994553334455",
    "created_at": "2025-11-13T18:25:00.000Z"
  }
}
```

### Etab: Redaktə
- PUT `/api/v1/salespeople/:id`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "full_name": "",
  "phone": "",
  "shop_name": "",
  "whatsapp": ""
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Satıcı uğurla yeniləndi.",
  "data": {
    "salesperson_id": 1,
    "full_name": "...",
    "phone": "...",
    "shop_name": "...",
    "whatsapp": "..."
  }
}
```

### Etab: Sil
- DELETE `/api/v1/salespeople/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satıcı uğurla silindi.",
  "data": null
}
```

---

## 3) Sifarişlər (Orders) – Tenant DB

### Etab: Siyahını gətir
- GET `/api/v1/orders`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Sifarişlər uğurla gətirildi.",
  "data": [
    {
      "order_id": 1,
      "customer_id": 1,
      "order_date": "2025-11-13",
      "status": "pending",
      "notes": "...",
      "customer_name": "Rəşad Əliyev"
    }
  ]
}
```

### Etab: Yarat (items ilə)
- POST `/api/v1/orders`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "order_date": "2025-11-14",
  "status": "pending",
  "notes": "Yeni sifariş",
  "items": [
    {
      "product_name": "Uşaq paltarı",
      "quantity": 10,
      "unit_price": 12.5,
      "discount": 5.0,
      "salesperson_id": 1
    }
  ]
}
```
- Response (201):
```json
{
  "success": true,
  "message": "Sifariş uğurla yaradıldı.",
  "data": {
    "order_id": 2,
    "customer_id": 1,
    "order_date": "2025-11-14",
    "status": "pending",
    "notes": "Yeni sifariş",
    "items": [{ "...": "..." }]
  }
}
```

### Etab: Detal (Get + items)
- GET `/api/v1/orders/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Sifariş uğurla gətirildi.",
  "data": {
    "order_id": 1,
    "customer_id": 1,
    "order_date": "2025-11-13",
    "status": "pending",
    "notes": "...",
    "items": [
      {
        "order_item_id": 1,
        "order_id": 1,
        "product_name": "Uşaq paltarı",
        "quantity": 5,
        "unit_price": 12.5,
        "discount": 2.5,
        "salesperson_id": 1
      }
    ]
  }
}
```

### Etab: Redaktə (items ilə)
- PUT `/api/v1/orders/:id`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "order_date": "2025-11-15",
  "status": "confirmed",
  "notes": "Yeniləndi",
  "items": [
    {
      "order_item_id": 10,
      "product_name": "Oyuncaq",
      "quantity": 3,
      "unit_price": 20,
      "discount": 0,
      "salesperson_id": 1
    }
  ]
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Sifariş uğurla yeniləndi.",
  "data": {
    "order_id": 1,
    "customer_id": 1,
    "order_date": "2025-11-15",
    "status": "confirmed",
    "notes": "Yeniləndi",
    "items": [{ "...": "..." }]
  }
}
```

### Etab: Sil
- DELETE `/api/v1/orders/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Sifariş uğurla silindi.",
  "data": null
}
```

---

## 4) Satışlar (Sales) – Tenant DB (borc məntiqi ilə)

### Etab: Siyahını gətir
- GET `/api/v1/sales`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satışlar uğurla gətirildi.",
  "data": [
    {
      "sale_id": 1,
      "customer_id": 1,
      "sale_date": "2025-11-13",
      "notes": "...",
      "customer_name": "Rəşad Əliyev",
      "total_amount": "110.00"
    }
  ]
}
```

### Etab: Yarat (items ilə, borcu artırır)
- POST `/api/v1/sales`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "sale_date": "2025-11-14",
  "from_order_id": null,
  "notes": "Satış birbaşa yaradıldı.",
  "items": [
    {
      "product_name": "Kişi köynəyi",
      "quantity": 10,
      "unit_price": 30,
      "discount": 10,
      "salesperson_id": 1
    }
  ]
}
```
- Response (201):
```json
{
  "success": true,
  "message": "Satış uğurla yaradıldı və borc yeniləndi.",
  "data": {
    "sale_id": 2,
    "customer_id": 1,
    "sale_date": "2025-11-14",
    "items": [{ "...": "..." }]
  }
}
```

### Etab: Detal (Get + items)
- GET `/api/v1/sales/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satış uğurla gətirildi.",
  "data": {
    "sale_id": 1,
    "customer_id": 1,
    "sale_date": "2025-11-13",
    "notes": "...",
    "items": [
      {
        "sale_item_id": 1,
        "sale_id": 1,
        "product_name": "Uşaq paltarı",
        "quantity": 5,
        "unit_price": 12.5,
        "discount": 2.5,
        "salesperson_id": 1
      }
    ]
  }
}
```

### Etab: Redaktə (items ilə, borcu düzəldir)
- PUT `/api/v1/sales/:id`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "sale_date": "2025-11-15",
  "from_order_id": null,
  "notes": "Yeniləndi",
  "items": [
    {
      "sale_item_id": 5,
      "product_name": "Kişi köynəyi",
      "quantity": 8,
      "unit_price": 30,
      "discount": 5,
      "salesperson_id": 1
    }
  ]
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Satış uğurla yeniləndi və borc düzəldildi.",
  "data": {
    "sale_id": 1,
    "customer_id": 1,
    "sale_date": "2025-11-15",
    "items": [{ "...": "..." }]
  }
}
```

### Etab: Sil (borcdan çıxılır)
- DELETE `/api/v1/sales/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Satış uğurla silindi və məbləğ borcdan çıxıldı.",
  "data": null
}
```

---

## 5) Ödənişlər (Payments) – Tenant DB (borcu azaldır)

### Etab: Siyahını gətir
- GET `/api/v1/payments`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Ödənişlər uğurla gətirildi.",
  "data": [
    {
      "payment_id": 1,
      "customer_id": 1,
      "sale_id": 1,
      "payment_date": "2025-11-13",
      "amount": "40.00",
      "notes": "İlkin ödəniş.",
      "customer_name": "Rəşad Əliyev"
    }
  ]
}
```

### Etab: Yarat (borcu azaldır)
- POST `/api/v1/payments`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "sale_id": 1,
  "payment_date": "2025-11-14",
  "amount": 50,
  "notes": "Növbəti ödəniş"
}
```
- Response (201):
```json
{
  "success": true,
  "message": "Ödəniş uğurla qeydə alındı və borc yeniləndi.",
  "data": {
    "payment_id": 2,
    "customer_id": 1,
    "sale_id": 1,
    "payment_date": "2025-11-14",
    "amount": 50,
    "notes": "Növbəti ödəniş"
  }
}
```

### Etab: Detal (Get)
- GET `/api/v1/payments/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Ödəniş uğurla gətirildi.",
  "data": {
    "payment_id": 1,
    "customer_id": 1,
    "sale_id": 1,
    "payment_date": "2025-11-13",
    "amount": "40.00",
    "notes": "İlkin ödəniş."
  }
}
```

### Etab: Redaktə (borcu düzəldir)
- PUT `/api/v1/payments/:id`
- Headers: `Authorization`, `Content-Type: application/json`
- Body:
```json
{
  "customer_id": 1,
  "sale_id": 1,
  "payment_date": "2025-11-15",
  "amount": 55,
  "notes": "Yenilənmiş məbləğ"
}
```
- Response (200):
```json
{
  "success": true,
  "message": "Ödəniş uğurla yeniləndi və borc düzəldildi.",
  "data": {
    "payment_id": 1,
    "customer_id": 1,
    "sale_id": 1,
    "payment_date": "2025-11-15",
    "amount": 55,
    "notes": "Yenilənmiş məbləğ"
  }
}
```

### Etab: Sil (borca geri əlavə olunur)
- DELETE `/api/v1/payments/:id`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Ödəniş uğurla silindi və məbləğ borca geri qaytarıldı.",
  "data": null
}
```

---

## 6) Borclar (Debts) – Tenant DB (read-only)

### Etab: Siyahını gətir (borcu olan müştərilər)
- GET `/api/v1/debts`
- Headers: `Authorization`
- Response (200):
```json
{
  "success": true,
  "message": "Borclar siyahısı uğurla gətirildi.",
  "data": [
    { "customer_id": 1, "full_name": "Rəşad Əliyev", "amount": "70.00" },
    { "customer_id": 2, "full_name": "Elvin Quliyev", "amount": "290.00" }
  ]
}
```

### Etab: Müəyyən müştərinin borcu
- GET `/api/v1/debts/:customer_id`
- Headers: `Authorization`
- Response (200, borc varsa):
```json
{
  "success": true,
  "message": "Müştərinin borcu uğurla gətirildi.",
  "data": {
    "debt_id": 1,
    "customer_id": 1,
    "amount": "70.00",
    "created_at": "2025-11-13T18:45:00.000Z"
  }
}
```
- Response (200, borc yoxdursa):
```json
{
  "success": true,
  "message": "Müştərinin borcu yoxdur.",
  "data": {
    "customer_id": "3",
    "amount": 0
  }
}
```

---

## Header nümunələri
- Auth endpointləri: yalnız `Content-Type: application/json`
- Digər endpointlər: həm `Authorization: Bearer <JWT>` həm də uyğun olduqda `Content-Type: application/json`

Bu faylı istinad kimi istifadə etməklə, hər bir səhifədə (Customers, Salespeople, Orders, Sales, Payments, Debts) hansı etaplarda hansı API-nin çağrılacağı, body-də hansı sahələrin göndəriləcəyi və necə cavab alınacağı aydın şəkildə görülə bilər.
