# Profile Image Instructions

## How to Add Your Profile Picture

1. **Place your image file** in this `src/assets/` folder
2. **Supported formats**: JPG, PNG, WebP, SVG
3. **Recommended size**: At least 400x400 pixels (square image works best)
4. **File naming**: Use a descriptive name like `profile.jpg`, `my-photo.png`, etc.

## How to Change the Image

1. **Option 1**: Replace the existing image file with the same name
2. **Option 2**: Update the `imageSrc` prop in `src/components/sections/Hero.tsx`

### Current Image Path
```tsx
<ProfileImage 
  imageSrc="/src/assets/profile.jpg" // ← Change this path to your image
  altText={`${portfolioData.personalInfo.name} - Profile Picture`}
  size="xl"
/>
```

### Example with Different Image
```tsx
<ProfileImage 
  imageSrc="/src/assets/my-photo.png" // ← Your image here
  altText={`${portfolioData.personalInfo.name} - Profile Picture`}
  size="xl"
/>
```

## Image Sizing Options

The ProfileImage component supports different sizes:
- `sm`: 96x96 pixels (24x24 in Tailwind)
- `md`: 128x128 pixels (32x32 in Tailwind)  
- `lg`: 256x256 pixels (64x64 in Tailwind)
- `xl`: 320x320 pixels (80x80 in Tailwind) - **Default for Hero section**

## Tips for Best Results

- Use a **square image** for perfect circular display
- **High resolution** images look crisp on all devices
- **Professional headshot** or **casual professional photo** works best
- **Good lighting** and **clear background** make your portfolio look polished
- **File size**: Keep under 2MB for fast loading

## Fallback

If no image is provided or the image fails to load, a beautiful animated User icon will be displayed as a placeholder.
