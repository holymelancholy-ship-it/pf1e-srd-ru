import os
import json

races_dir = 'data/races'
output_file = 'data/races_manifest.json'

if os.path.exists(races_dir):
    # Получаем список всех файлов в папке races, убираем расширение .json
    files = [f.replace('.json', '') for f in os.listdir(races_dir) if f.endswith('.json')]
    
    # Сохраняем список в JSON
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(files, f, indent=2)
    print(f"✅ Манифест обновлен! Найдено рас: {len(files)}")
else:
    print("❌ Папка data/races не найдена.")