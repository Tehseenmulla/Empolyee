# Employee Backend Setup (Hinglish)

## Yeh backend kya karta hai
Ek hi backend + database (MongoDB) hai jise **Employee Portal** aur
**Admin Portal** dono use karenge. Isliye "Total Employees" ka data
dono jagah automatically same dikhega.

## Steps (pehli baar setup)

1. Terminal me is folder ke andar jao:
   ```
   cd employee-backend
   ```

2. Dependencies install karo:
   ```
   npm install
   ```

3. MongoDB chalu karo (agar local install hai):
   ```
   mongod
   ```
   (Agar MongoDB Atlas - cloud - use kar rahi ho to `.env` file me
   `MONGO_URI` ko apne Atlas connection string se replace kar dena.)

4. Server start karo:
   ```
   npm run dev
   ```
   Agar sab sahi hua to terminal me dikhega:
   ```
   MongoDB connected ✅
   Server 5000 par chal raha hai 🚀
   ```

## API Endpoints (dono portals ke liye same)

| Method | URL                        | Kaam                        |
|--------|----------------------------|------------------------------|
| GET    | /api/employees              | Sab employees ki list        |
| GET    | /api/employees/:id          | Ek employee ki detail        |
| POST   | /api/employees              | Naya employee add karna      |
| PUT    | /api/employees/:id          | Employee update karna        |
| DELETE | /api/employees/:id          | Employee delete karna        |

## React side (dono portals me)

`TotalEmployees.example.jsx` file ko dekho - isi tarah ka component
Employee Portal me bhi banao aur Admin Portal me bhi. Dono same URL
(`http://localhost:5000/api/employees`) call karenge, is liye data
hamesha match karega.

## Test karne ke liye (data add karna)

Naya employee add karne ke liye Postman/Thunder Client se ya
browser console se yeh POST request bhejo:

```
POST http://localhost:5000/api/employees
Body (JSON):
{
  "name": "Riya Sharma",
  "email": "riya@example.com",
  "phone": "9876543210",
  "department": "HR",
  "position": "HR Executive"
}
```

Phir GET http://localhost:5000/api/employees kholo browser me -
wahi data dikhega jo Total Employees page pe aayega.

## Agla step
Jab yeh basic setup chal jaye, to bata dena - fir hum
Employee Portal ke "Notifications/Announcements" wale slide me bhi
yeh "Total Employees" link/option jodenge (jaisa aapne bataya tha),
aur Admin Portal me bhi wahi page connect karenge.
