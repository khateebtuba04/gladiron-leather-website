import os
from PIL import Image
import numpy as np

def process_metallic():
    input_path = "public/metallic_source.png"
    output_path = "public/gladiron-logo-metallic.png"
    
    if not os.path.exists(input_path):
        print("Error: Input file not found.")
        return

    try:
        print(f"Processing {input_path}...")
        img = Image.open(input_path).convert("RGBA")
        data = np.array(img)
        
        # Calculate Luminosity
        # Metallic text is light, Background is dark (black leather)
        # We want to keep Light pixels and make Dark pixels transparent.
        
        # Get RGB channels
        rgb = data[..., :3]
        
        # Simple average for brightness
        brightness = np.mean(rgb, axis=2)
        
        # Define thresholds
        # Leather isn't pitch black, it has texture. 
        # Metallic silver is quite bright.
        
        # Let's map brightness to alpha.
        # Brightness < 30 -> Transparent
        # Brightness > 100 -> Opaque
        # Smooth transition in betweeen
        
        black_point = 30
        white_point = 100
        
        alpha = (brightness - black_point) / (white_point - black_point)
        alpha = np.clip(alpha, 0, 1) * 255
        
        # Update Alpha channel
        data[..., 3] = alpha.astype(np.uint8)
        
        # Save
        new_img = Image.fromarray(data)
        new_img.save(output_path)
        print(f"Success! Saved to {output_path}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    process_metallic()
