import os
from PIL import Image, ImageOps
import numpy as np

def refine_logo():
    input_path = "public/spartan-logo.jpg"
    output_path = "public/spartan-logo-adaptive.png"
    
    if not os.path.exists(input_path):
        # Fallback to png if jpg not found (though user said jpg)
        input_path = "public/spartan-logo.png"
        if not os.path.exists(input_path):
            print("Error: Input logo file not found.")
            return

    try:
        print(f"Processing {input_path}...")
        img = Image.open(input_path).convert("RGB")
        
        # 1. Convert to Grayscale to get luminosity
        gray = img.convert("L")
        data = np.array(gray)
        
        # 2. Determine if background is Light or Dark
        # Check corners
        corners = [data[0,0], data[0,-1], data[-1,0], data[-1,-1]]
        avg_corner = np.mean(corners)
        
        is_light_bg = avg_corner > 128
        
        if is_light_bg:
            print("Detected Light Background. Inverting for Alpha...")
            # If background is white (255), we want it transparent (0). 
            # So Alpha = 255 - grayscale_value
            # But we also want to clean up "nearly white" noise.
            
            # Invert so background is 0 (black/transparent) and icon is 255 (white/opaque)
            inverted = 255 - data
            
            # 3. Apply Levels/Contrast stretching to clean up edges
            # Any pixel close to 0 (background) should be snapped to 0
            # Any pixel close to 255 (icon) should be snapped to 255
            # Keep midtones for anti-aliasing
            
            # Normalize to 0-1
            norm = inverted / 255.0
            
            # Apply S-curve or simple thresholding with soft edges
            # Let's use a "Levels" approach:
            # Black point: 0.1 (Everything below 10% brightness becomes transparent)
            # White point: 0.8 (Everything above 80% brightness becomes fully solid)
            black_point = 0.05
            white_point = 0.9
            
            # Clip and stretch
            alpha = (norm - black_point) / (white_point - black_point)
            alpha = np.clip(alpha, 0, 1)
            
            # Convert back to 0-255 uint8
            alpha_uint8 = (alpha * 255).astype(np.uint8)
            
        else:
            print("Detected Dark Background. Using luminosity for Alpha...")
            # Background is already dark (0), so it maps to transparent naturally.
            norm = data / 255.0
            black_point = 0.1
            white_point = 0.9
            alpha = (norm - black_point) / (white_point - black_point)
            alpha_uint8 = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)

        # 4. Construct Final Image
        # We want a PURE WHITE icon (255, 255, 255) with this calculated Alpha
        
        # Create a solid white image
        white_bg = Image.new("RGB", img.size, (255, 255, 255))
        
        # Create final RGBA
        final_img = white_bg.convert("RGBA")
        
        # Inject our calculated alpha channel
        alpha_img = Image.fromarray(alpha_uint8, mode='L')
        final_img.putalpha(alpha_img)
        
        final_img.save(output_path, "PNG")
        print(f"Success! Refined logo saved to {output_path}")

    except Exception as e:
        print(f"An error occurred: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    refine_logo()
