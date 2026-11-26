var bookmarkName = document.getElementById("bookmarkName");
var Site = document.getElementById("Site");
var display = document.getElementById("display");
var exampleModal = document.getElementById("exampleModal");
const noBookmarks = document.getElementById("noBookmarks");
exampleModal.addEventListener("shown.bs.modal", function () {});
var siteList = [];
if (localStorage.getItem("siteList")) {
  siteList = JSON.parse(localStorage.getItem("siteList"));
  displayBookmark();
}

function addBookmark() {
  if (validation(bookmarkName) && validation(Site)) {
    var bookmark = {
      id: Date.now(),
      name: bookmarkName.value,
      site: Site.value,
    };
    siteList.push(bookmark);
    localStorage.setItem("siteList", JSON.stringify(siteList));
    displayBookmark();
    clearInput();
    const backdrop = document.querySelector(".modal-backdrop");
    if (backdrop) {
      backdrop.parentNode.removeChild(backdrop);
      exampleModal.classList.add("d-none");
      document.body.classList.remove("modal-open");
    }
  } else {
    exampleModal.classList.remove("d-none");
  }
}
function toggleEmptyState(list) {
  noBookmarks.classList.toggle("d-none", list.length > 0);
}
function clearInput() {
  bookmarkName.value = "";
  Site.value = "";

  bookmarkName.classList.remove("is-valid");
  Site.classList.remove("is-valid");
}

function displayBookmark(list = siteList) {
  toggleEmptyState(siteList);
  var box = "";
  for (var i = 0; i < list.length; i++) {
    box += ` <tr>
                            <td id="" class="index pt-3">${i + 1}</td>
                            <td class="bookmarkName pt-3">${list[i].name}</td>
                            <td class="visit">
                                <a href="${
                                  list[i].site
                                }" target="_blank" class="btn px-3  btn-visit ">
                                    <i id="visit-icon" class="fa-solid fa-eye"></i>
                                    Visit
                                </a>
                            </td>
                            <td class="delete">
                                <button onclick= "deleteBookmark(${
                                  list[i].id
                                })" class="btn btn-danger ">
                                    <i class="fa-solid fa-trash-can"></i>
                                    Delete
                                </button>
                            </td>
                        </tr>`;
  }
  display.innerHTML = box;
}
function deleteBookmark(index) {
  for (var i = 0; i < siteList.length; i++) {
    if (siteList[i].id == index) {
      siteList.splice(i, 1);
      break;
    }
  }
  localStorage.setItem("siteList", JSON.stringify(siteList));
  displayBookmark();
}
function validation(input) {
  var regex = {
    bookmarkName: /^\w{3,}\s*\w*\s*\w*$/,
    Site: /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-._~:?#[\]@!$&'()*+,;=.]+)?(\/[\w\-._~:?#[\]@!$&'()*+,;=.]+)?$/i,
  };

  if (regex[input.id].test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
  }
}
function checkValidation() {
  validation(bookmarkName);
  validation(Site);
}
