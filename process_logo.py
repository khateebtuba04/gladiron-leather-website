import os
from PIL import Image
import numpy as np

def process_logo():
    input_path = "images/new-spartan-logo.png"
    output_path = "public/spartan-logo-v2.png"
    
    if not os.path.exists(input_path):
        print(f"Error: {input_path} not found.")
        return

    try:
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # Assume background color is the color of the top-left pixel
        bg_color = data[0, 0]
        
        # Separate channels for easier calculation
        r, g, b, a = data.T
        bg_r, bg_g, bg_b, _ = bg_color
        
        # Calculate mask (True where pixel is "background")
        # Using simple absolute difference threshold
        threshold = 50
        # Transpose back not needed if we access data directly, but here we used data.T to get channels
        # Let's verify shapes. data is (H, W, 4).
        # We need mask to be (H, W).
        # Direct calculation on data:
        diff = np.abs(data[..., :3] - bg_color[:3])
        mask = np.all(diff < [threshold, threshold, threshold], axis=-1)
        
        print(f"Image shape: {data.shape}")
        print(f"Mask shape: {mask.shape}")

        # Check if background is light
        is_light_bg = np.mean(bg_color[:3]) > 128
        
        new_data = data.copy()
        
        # 1. Remove background (Set Alpha to 0 where mask is True)
        new_data[mask, 3] = 0
        
        # 2. Adapt Icon Color (If light BG, make icon White to stand out on dark site)
        if is_light_bg:
            print("Detected Light Background. Making icon White.")
            # Where mask is False (the icon), set RGB to 255
            new_data[~mask, 0] = 255 # R
            new_data[~mask, 1] = 255 # G
            new_data[~mask, 2] = 255 # B
            # Alpha remains original (255)
            
        else:
            print("Detected Dark Background. Keeping original icon color.")
            
        # Create new image
        new_img = Image.fromarray(new_data)
        new_img.save(output_path)
        print(f"Success! Saved to {output_path}")
        
    except Exception as e:
        print(f"An error occurred: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    process_logo()
