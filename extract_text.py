#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script para extraer texto de un PDF que contiene imágenes usando OCR
"""

import sys
import os

def extract_text_from_pdf(pdf_path):
    """Extrae texto de un PDF usando OCR"""
    
    try:
        # Intentar importar las bibliotecas necesarias
        try:
            from pdf2image import convert_from_path
            from PIL import Image
        except ImportError:
            print("Instalando bibliotecas necesarias...")
            os.system("pip install pdf2image pillow pytesseract")
            from pdf2image import convert_from_path
            from PIL import Image
        
        try:
            import pytesseract
        except ImportError:
            print("Instalando pytesseract...")
            os.system("pip install pytesseract")
            import pytesseract
        
        print(f"Extrayendo texto de: {pdf_path}")
        print("Esto puede tomar unos minutos...")
        
        # Convertir PDF a imágenes
        try:
            images = convert_from_path(pdf_path, dpi=300)
            print(f"PDF convertido a {len(images)} imagen(es)")
        except Exception as e:
            print(f"Error al convertir PDF: {e}")
            print("\nIntentando método alternativo...")
            # Método alternativo si pdf2image no funciona
            try:
                import fitz  # PyMuPDF
                doc = fitz.open(pdf_path)
                images = []
                for page_num in range(len(doc)):
                    page = doc[page_num]
                    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
                    img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                    images.append(img)
                doc.close()
                print(f"PDF convertido a {len(images)} imagen(es) usando PyMuPDF")
            except ImportError:
                print("Instalando PyMuPDF...")
                os.system("pip install PyMuPDF")
                import fitz
                doc = fitz.open(pdf_path)
                images = []
                for page_num in range(len(doc)):
                    page = doc[page_num]
                    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
                    img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                    images.append(img)
                doc.close()
                print(f"PDF convertido a {len(images)} imagen(es) usando PyMuPDF")
        
        # Extraer texto de cada imagen usando OCR
        all_text = []
        for i, image in enumerate(images, 1):
            print(f"Procesando página {i}/{len(images)}...")
            try:
                # Configurar Tesseract para español e inglés
                text = pytesseract.image_to_string(image, lang='spa+eng')
                if text.strip():
                    all_text.append(f"\n--- Página {i} ---\n")
                    all_text.append(text)
                    print(f"Texto extraído de la página {i}")
                else:
                    print(f"Advertencia: No se encontró texto en la página {i}")
            except Exception as e:
                print(f"Error en OCR de página {i}: {e}")
                # Intentar sin especificar idioma
                try:
                    text = pytesseract.image_to_string(image)
                    if text.strip():
                        all_text.append(f"\n--- Página {i} ---\n")
                        all_text.append(text)
                except:
                    print(f"No se pudo extraer texto de la página {i}")
        
        return "\n".join(all_text)
        
    except Exception as e:
        print(f"Error general: {e}")
        print("\nIntentando método simple con PyPDF2...")
        try:
            import PyPDF2
            with open(pdf_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                text_parts = []
                for page_num, page in enumerate(pdf_reader.pages, 1):
                    try:
                        text = page.extract_text()
                        if text.strip():
                            text_parts.append(f"\n--- Página {page_num} ---\n")
                            text_parts.append(text)
                    except:
                        pass
                if text_parts:
                    return "\n".join(text_parts)
        except ImportError:
            print("Instalando PyPDF2...")
            os.system("pip install PyPDF2")
            import PyPDF2
            with open(pdf_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                text_parts = []
                for page_num, page in enumerate(pdf_reader.pages, 1):
                    try:
                        text = page.extract_text()
                        if text.strip():
                            text_parts.append(f"\n--- Página {page_num} ---\n")
                            text_parts.append(text)
                    except:
                        pass
                if text_parts:
                    return "\n".join(text_parts)
        except Exception as e2:
            print(f"Error con PyPDF2: {e2}")
        
        return None

if __name__ == "__main__":
    pdf_file = "Everything a Product Manager actually does.pdf"
    
    if not os.path.exists(pdf_file):
        print(f"Error: No se encontró el archivo {pdf_file}")
        sys.exit(1)
    
    print("=" * 60)
    print("Extractor de Texto de PDF con OCR")
    print("=" * 60)
    
    extracted_text = extract_text_from_pdf(pdf_file)
    
    if extracted_text:
        # Guardar en archivo
        output_file = "extracted_text.txt"
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(extracted_text)
        
        print("\n" + "=" * 60)
        print(f"¡Texto extraído exitosamente!")
        print(f"Guardado en: {output_file}")
        print("=" * 60)
        print("\nPrimeras 500 caracteres del texto extraído:")
        print("-" * 60)
        print(extracted_text[:500])
        print("-" * 60)
    else:
        print("\nNo se pudo extraer texto del PDF.")
        print("El PDF podría ser solo imágenes sin texto extraíble.")
        print("Por favor, verifica que Tesseract OCR esté instalado.")
