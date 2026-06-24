const BASE_URL = "https://api.dictionaryapi.dev/api/v2/entries/en";

export async function searchWord(word: string) {
  try {
    const response = await fetch(`${BASE_URL}/${word}`);

    if (response.status === 404) {
      return {
        success: false,
        type: "NOT_FOUND",
      };
    }

    if (!response.ok) {
      return {
        success: false,
        type: "ERROR",
      };
    }

    const data = await response.json();

    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      type: "NO_INTERNET",
    };
  }
}