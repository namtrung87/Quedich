
import os
import re

path = r"E:\Drive\Antigravitiy\Orchesta assistant\kinh_dich_app"
data_js_path = os.path.join(path, "data.js")
part1_path = os.path.join(path, "data_enrichment_part1.js")
part2_path = os.path.join(path, "data_enrichment_part2.js")

with open(data_js_path, "r", encoding="utf-8") as f:
    data_js = f.read()

with open(part1_path, "r", encoding="utf-8") as f:
    part1_content = f.read()
    part1_data = re.search(r"const HEX_ENRICHMENT_PART1 = (\{.*\});", part1_content, re.DOTALL).group(1)

with open(part2_path, "r", encoding="utf-8") as f:
    part2_content = f.read()
    part2_data = re.search(r"const HEX_ENRICHMENT_PART2 = (\{.*\});", part2_content, re.DOTALL).group(1)

merge_logic = f"""
const HEX_ENRICHMENT = {{
    ...{part1_data[1:-1]},
    ...{part2_data[1:-1]}
}};

// Enrich HEXAGRAMS array
HEXAGRAMS.forEach(hex => {{
    const extra = HEX_ENRICHMENT[hex.id];
    if (extra) {{
        hex.hao_tu = extra.hao_tu;
        hex.nap_giap = extra.nap_giap;
    }}
}});
"""

with open(data_js_path, "a", encoding="utf-8") as f:
    f.write("\n" + merge_logic)

print("Merge complete")
