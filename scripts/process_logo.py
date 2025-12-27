from PIL import Image
import sys

def remove_background(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        datas = img.getdata()

        newData = []
        for item in datas:
            # Change all white (also shades of whites)
            # to transparent
            if item[0] > 220 and item[1] > 220 and item[2] > 220:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)

        img.putdata(newData)
        img.save(output_path, "PNG")
        print(f"Successfully saved to {output_path}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    input_file = r"C:/Users/Anand/.gemini/antigravity/brain/0217b476-5a33-4f2b-9a0f-a9bb281406c6/uploaded_image_1766822572912.png"
    output_file = r"C:/Users/Anand/.gemini/antigravity/scratch/crandalls-chicken/src/assets/logo.png"
    remove_background(input_file, output_file)
