const modal = document.getElementById("carouselModal");
const logoImg = document.getElementById("carouselLogo");
const collegeName = document.getElementById("collegeName");
const courseName = document.getElementById("courseName");
const closeBtn = document.querySelector(".close");

let index = 0;

const carouselData = [
 { logo:'CCS.jpg', college:'College of Computing Studies', course:'- Bachelor of Science in Information Technology' },
 { logo:'CHS.jpg', college:'College of Health Sciences', course:'- Bachelor of Science in Nursing\n- Bachelor of Science in Physical Therapy' },
 { logo:'CCJ.jpg', college:'College of Criminal Justice', course:'- Bachelor of Science in Criminology' },
 { logo:'CED.jpg', college:'College of Education', course:'- Bachelor of Physical Education\n- BSED English\n- BSED Science\n- BSED Mathematics\n- BSED Social Studies' },
 { logo:'CPBM.jpg', college:'College of Business and Public Management', course:'- Bachelor of Public Administration\n- BSBA Business Economics\n- BSBA HRM\n- BSBA Marketing\n- BS Hospitality Management' },
 { logo:'CL.jpg', college:'College of Law', course:'- Juris Doctor' },
 { logo:'CAS.jpg', college:'College of Arts and Sciences', course:'- BA Communication\n- BA Political Science\n- BS Psychology\n- BS Social Work' }
];

function openCarouselAt(i) {
 index = i;
 updateContent();
 modal.style.display = "flex";
}

function updateContent() {
 const item = carouselData[index];
 logoImg.src = item.logo;
 collegeName.textContent = item.college;
 courseName.textContent = item.course;
}

document.getElementById("prevBtn").onclick = () => {
 index = (index - 1 + carouselData.length) % carouselData.length;
 updateContent();
};

document.getElementById("nextBtn").onclick = () => {
 index = (index + 1) % carouselData.length;
 updateContent();
};

closeBtn.onclick = () => modal.style.display = "none";