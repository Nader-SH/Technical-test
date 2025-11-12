document.addEventListener("DOMContentLoaded", () => {
  const pageIds = ["page1", "page2", "page3", "page4"];
  const allCheckbox = document.getElementById("checkbox-all");
  const doneButton = document.querySelector(".done-button");

  if (!allCheckbox || !doneButton) return;

  const getCheckbox = (id) => document.getElementById(`checkbox-${id}`);

  const toggleCheckbox = (id) => {
    const checkbox = getCheckbox(id);
    if (!checkbox) return;

    if (id === "all") {
      const isChecked = checkbox.classList.contains("checked");
      checkbox.classList.toggle("checked");

      pageIds.forEach((pageId) => {
        const pageCheckbox = getCheckbox(pageId);
        if (!pageCheckbox) return;
        if (isChecked) {
          pageCheckbox.classList.remove("checked");
        } else {
          pageCheckbox.classList.add("checked");
        }
      });
    } else {
      checkbox.classList.toggle("checked");
      updateAllCheckbox();
    }
  };

  const updateAllCheckbox = () => {
    const allChecked = pageIds.every((id) => {
      const checkbox = getCheckbox(id);
      return checkbox && checkbox.classList.contains("checked");
    });

    if (allChecked) {
      allCheckbox.classList.add("checked");
    } else {
      allCheckbox.classList.remove("checked");
    }
  };

  const handleDone = () => {
    const selected = pageIds.filter((id) => {
      const checkbox = getCheckbox(id);
      return checkbox && checkbox.classList.contains("checked");
    });

    if (selected.length === 0) {
      window.alert("No pages selected");
    } else {
      const readable = selected
        .map((id) => id.replace("page", "Page "))
        .join(", ");
      window.alert(`Selected pages: ${readable}`);
    }
  };

  const handleClick = (event) => {
    const targetId = event.currentTarget.dataset.target;
    if (targetId) {
      toggleCheckbox(targetId);
    }
  };

  document.querySelectorAll(".page-label").forEach((label) => {
    label.addEventListener("click", handleClick);
  });

  document.querySelectorAll(".checkbox").forEach((checkbox) => {
    if (checkbox.id === "checkbox-all") {
      checkbox.addEventListener("click", () => toggleCheckbox("all"));
    } else {
      const id = checkbox.id.replace("checkbox-", "");
      checkbox.addEventListener("click", () => toggleCheckbox(id));
    }
  });

  doneButton.addEventListener("click", handleDone);
});
