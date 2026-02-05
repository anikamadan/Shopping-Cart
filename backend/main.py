from fastapi import FastAPI, Depends, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from supabase import create_client, Client
import os

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],

    allow_headers=["*"],
)

def get_current_user(request: Request):
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing token")
    token = auth_header.split(" ")[1]
    try:
        user = supabase.auth.get_user(token)
        return user.user.id
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")

@app.get("/categories")
def get_categories():
    result = supabase.table("categories").select("*").execute()
    return result.data

@app.get("/categories/{category_id}/products")
def get_products(category_id: int):
    result = supabase.table("product").select("*").eq("category_id", category_id).execute()
    return result.data

# @app.get("/cart")
# def get_cart(user_id: str = Depends(get_current_user)):
#     result = supabase.table("cart_items").select("*").eq("user_id", user_id).execute()
#     return result.data

@app.get("/cart")
def get_cart(user_id: str = Depends(get_current_user)):
    cart_items = supabase.table("cart_items").select("*").eq("user_id", user_id).execute().data

    product_ids = [item["product_id"] for item in cart_items]
    if not product_ids:
        return []

    products = supabase.table("product").select("*").in_("id", product_ids).execute().data

    # Map product_id -> product details
    product_map = {p["id"]: p for p in products}

    # Combine each cart item with its product
    cart_with_products = []
    for item in cart_items:
        product = product_map.get(item["product_id"])
        if product:
            cart_with_products.append({
                "cart_id": item["id"],
                "product_id": item["product_id"],
                "product_title": product["title"],
                "product_price": product["price"],
            })

    return cart_with_products


@app.post("/cart/add")
def add_to_cart(item: dict, user_id: str = Depends(get_current_user)):
    item["user_id"] = user_id
    result = supabase.table("cart_items").insert(item).execute()
    return result.data

@app.get("/product/{product_id}")
def get_product(product_id: int):
    result = supabase.table("product").select("*").eq("id", product_id).single().execute()
    if result.data:
        return result.data
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/cart/checkout")
def checkout(user_id: str = Depends(get_current_user)):
    supabase.table("cart_items").delete().eq("user_id", user_id).execute()
    return {"message": "Checkout complete"}
