"""
Image and Video Filter Modules
Modular filter system for dynamic processing
"""

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
import os
from datetime import datetime


class ImageFilters:
    """Image processing filters"""
    
    def __init__(self):
        self.filters_list = {
            'brightness': {'label': 'Brightness', 'min': 0, 'max': 2},
            'contrast': {'label': 'Contrast', 'min': 0, 'max': 2},
            'saturation': {'label': 'Saturation', 'min': 0, 'max': 2},
            'blur': {'label': 'Blur', 'min': 1, 'max': 20},
            'grayscale': {'label': 'Grayscale', 'min': 0, 'max': 1},
            'sepia': {'label': 'Sepia', 'min': 0, 'max': 1},
            'edge_enhance': {'label': 'Edge Enhance', 'min': 0, 'max': 1},
            'smooth': {'label': 'Smooth', 'min': 0, 'max': 1},
            'hue_rotate': {'label': 'Hue Rotate', 'min': 0, 'max': 360},
            'invert': {'label': 'Invert', 'min': 0, 'max': 1},
        }
    
    def get_filter_list(self):
        return self.filters_list
    
    def apply_brightness(self, img, factor):
        enhancer = ImageEnhance.Brightness(img)
        return enhancer.enhance(factor)
    
    def apply_contrast(self, img, factor):
        enhancer = ImageEnhance.Contrast(img)
        return enhancer.enhance(factor)
    
    def apply_saturation(self, img, factor):
        enhancer = ImageEnhance.Color(img)
        return enhancer.enhance(factor)
    
    def apply_blur(self, img, radius):
        return img.filter(ImageFilter.GaussianBlur(radius=int(radius)))
    
    def apply_grayscale(self, img, intensity):
        gray = img.convert('L')
        return Image.blend(img, gray.convert('RGB'), intensity)
    
    def apply_sepia(self, img, intensity):
        img = img.convert('RGB')
        sepia = Image.new('RGB', img.size)
        pixels = img.load()
        sepia_pixels = sepia.load()
        
        for y in range(img.height):
            for x in range(img.width):
                r, g, b = pixels[x, y]
                
                tr = int(0.393 * r + 0.769 * g + 0.189 * b)
                tg = int(0.349 * r + 0.686 * g + 0.168 * b)
                tb = int(0.272 * r + 0.534 * g + 0.131 * b)
                
                tr = min(255, tr)
                tg = min(255, tg)
                tb = min(255, tb)
                
                sepia_pixels[x, y] = (tr, tg, tb)
        
        return Image.blend(img, sepia, intensity)
    
    def apply_edge_enhance(self, img, intensity):
        enhanced = img.filter(ImageFilter.EDGE_ENHANCE)
        return Image.blend(img, enhanced, intensity)
    
    def apply_smooth(self, img, intensity):
        smooth = img.filter(ImageFilter.SMOOTH)
        return Image.blend(img, smooth, intensity)
    
    def apply_invert(self, img, intensity):
        inverted = Image.eval(img, lambda x: 255 - x)
        return Image.blend(img, inverted, intensity)
    
    def apply_filters(self, filepath, filters_dict, output_folder):
        """Apply multiple filters to image"""
        img = Image.open(filepath)
        
        for filter_name, value in filters_dict.items():
            if value > 0:
                if filter_name == 'brightness':
                    img = self.apply_brightness(img, value)
                elif filter_name == 'contrast':
                    img = self.apply_contrast(img, value)
                elif filter_name == 'saturation':
                    img = self.apply_saturation(img, value)
                elif filter_name == 'blur':
                    img = self.apply_blur(img, value)
                elif filter_name == 'grayscale':
                    img = self.apply_grayscale(img, value)
                elif filter_name == 'sepia':
                    img = self.apply_sepia(img, value)
                elif filter_name == 'edge_enhance':
                    img = self.apply_edge_enhance(img, value)
                elif filter_name == 'smooth':
                    img = self.apply_smooth(img, value)
                elif filter_name == 'invert':
                    img = self.apply_invert(img, value)
        
        # Save processed image
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        output_name = f"edited_{timestamp}_{os.path.basename(filepath)}"
        output_path = os.path.join(output_folder, output_name)
        img.save(output_path)
        
        return output_path


class VideoFilters:
    """Video processing filters"""
    
    def __init__(self):
        self.filters_list = {
            'brightness': {'label': 'Brightness', 'min': 0, 'max': 2},
            'contrast': {'label': 'Contrast', 'min': 0, 'max': 2},
            'saturation': {'label': 'Saturation', 'min': 0, 'max': 2},
            'grayscale': {'label': 'Grayscale', 'min': 0, 'max': 1},
            'blur': {'label': 'Blur', 'min': 1, 'max': 20},
            'resize': {'label': 'Resize', 'min': 0.5, 'max': 2},
        }
    
    def get_filter_list(self):
        return self.filters_list
    
    def apply_filters(self, filepath, filters_dict, output_folder):
        """Apply filters to video (placeholder - implement with ffmpeg or opencv)"""
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        output_name = f"edited_{timestamp}_{os.path.basename(filepath)}"
        output_path = os.path.join(output_folder, output_name)
        
        # TODO: Implement video processing with ffmpeg or opencv
        # For now, return placeholder
        return output_path
