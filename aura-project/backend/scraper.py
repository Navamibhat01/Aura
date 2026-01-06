import requests
from bs4 import BeautifulSoup

def scrape_amazon(url: str) -> str | None:
    headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/115.0.0.0 Safari/537.36"
        )
    }
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        soup = BeautifulSoup(response.content, "html.parser")

        title = soup.select_one("#productTitle")
        title_text = title.get_text(strip=True) if title else "No title"

        description_parts = []

        desc = soup.select_one("#productDescription")
        if desc:
            description_parts.append(desc.get_text(" ", strip=True))

        aplus = soup.select_one("#aplus_feature_div")
        if aplus:
            description_parts.append(aplus.get_text(" ", strip=True))

        feature_bullets = soup.select_one("#feature-bullets")
        if feature_bullets:
            description_parts.append(feature_bullets.get_text(" ", strip=True))

        description_text = " ".join(description_parts).strip()
        return f"{title_text}. {description_text}" if description_text else title_text

    except Exception as e:
        print(f"❌ Error scraping Amazon: {e}")
        return None
