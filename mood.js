function runSearch() {

  // TODO: Clear the results pane before you run a new search
  openResultsPane();

  // ---- clear previous results (images + suggestions) ----
  const resultsContainer = document.getElementById("resultsImageContainer");
  resultsContainer.replaceChildren();
  const suggestionsUL = document.querySelector(".suggestions ul");
  suggestionsUL.replaceChildren();

  // TODO: Delete this line
  // addFakeResults();   // <-- delete this line

  // TODO: Build your queries, following the documentation for your chosen endpoints
  const query = document.querySelector(".search input").value.trim();
  if (!query) return false;

  let request = new XMLHttpRequest();

  // TODO: Construct the request object and add appropriate event listeners to
  // handle responses.
  const url = `${bing_api_endpoint}?q=${encodeURIComponent(query)}&count=18&safeSearch=Moderate`;
  request.open("GET", url);
  request.responseType = "json";
  request.setRequestHeader("Ocp-Apim-Subscription-Key", bing_api_key);

  request.addEventListener("load", (event) => {
    const data = event.target.response;

    // render images into #resultsImageContainer
    const imgs = (data && data.value) ? data.value : [];
    imgs.forEach((imgObj) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("resultImage");

      const img = document.createElement("img");
      img.src = imgObj.thumbnailUrl;
      img.alt = imgObj.name || "";

      wrapper.appendChild(img);
      resultsContainer.appendChild(wrapper);

      // clicking result image adds it to the mood board
      wrapper.addEventListener("click", () => {
        const board = document.getElementById("board");
        const saved = document.createElement("div");
        saved.classList.add("savedImage");

        const savedImg = document.createElement("img");
        savedImg.src = imgObj.contentUrl || imgObj.thumbnailUrl;
        savedImg.alt = imgObj.name || "";

        saved.appendChild(savedImg);
        board.appendChild(saved);
      });
    });

    // ---- second XHR: suggested searches ----
    const suggestReq = new XMLHttpRequest();
    const suggestUrl = `https://api.bing.microsoft.com/v7.0/suggestions?q=${encodeURIComponent(query)}`;
    suggestReq.open("GET", suggestUrl);
    suggestReq.responseType = "json";
    suggestReq.setRequestHeader("Ocp-Apim-Subscription-Key", bing_api_key);

    suggestReq.addEventListener("load", (e2) => {
      const sdata = e2.target.response;
      const suggestions =
        sdata?.suggestionGroups?.[0]?.searchSuggestions?.map(s => s.displayText) || [];

      // render related concepts into .suggestions ul
      suggestions.slice(0, 7).forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        suggestionsUL.appendChild(li);

        // clicking related concept runs a new search
        li.addEventListener("click", () => {
          document.querySelector(".search input").value = text;
          runSearch();
        });
      });
    });

    // TODO: Depending on what API(s) you use, you may need to send a second request to get suggested searches
    suggestReq.send();
  });

  // TODO: Send the request
  request.send();

  return false;
}
