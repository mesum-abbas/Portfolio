# 🚀 Get Your Contact Form Working in 2 Minutes!

## **The Problem:**
Your contact form is currently using a placeholder Form ID (`xgvzrpoo`) which doesn't exist. That's why emails aren't being sent.

## **The Solution:**
Get your own Formspree Form ID and replace the placeholder.

## **Step-by-Step Setup:**

### **Step 1: Get Your Formspree Form ID (1 minute)**
1. **Go to**: [https://formspree.io/](https://formspree.io/)
2. **Sign up/Login**: Use GitHub or Google for quick signup
3. **Click**: "New Form"
4. **Name it**: "Portfolio Contact" (or any name you want)
5. **Copy the Form ID**: It looks like `xrgkqjab` (just the letters/numbers, not the full URL)

### **Step 2: Update Your Code (30 seconds)**
1. **Open**: `src/components/sections/Contact.tsx`
2. **Find this line**: `const [state, handleSubmit] = useForm("xgvzrpoo");`
3. **Replace**: `"xgvzrpoo"` with your actual Form ID
4. **Example**: `const [state, handleSubmit] = useForm("xrgkqjab");`

### **Step 3: Test It! (1 minute)**
1. **Save the file**
2. **Go to**: `http://localhost:3000/`
3. **Fill out the contact form**
4. **Submit** - You'll receive the email immediately!

## **What You'll See:**
- ✅ **Before**: Form shows error messages
- ✅ **After**: Form sends emails to your inbox instantly!

## **Need Help?**
- The Formspree dashboard shows all form submissions
- You can customize email notifications
- Free tier: 50 submissions/month (perfect for portfolios)

## **Quick Test:**
Once you update the Form ID, try sending a test message to yourself. It should work immediately!
