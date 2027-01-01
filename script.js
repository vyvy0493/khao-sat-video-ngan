/* ============================================================================
   1. CẤU HÌNH KHO 6 VIDEO MỤC TIÊU (TARGET) & 4 VIDEO ĐỆM (FILLER)
   ============================================================================ */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwt_NebhQHccUyTW2MujrllXYrI44kyOaSNvRjIvJnIY3o8J5os8wdJoEUTyoh4yXWeYA/exec";

// 6 Video mục tiêu (2 mức rủi ro × 3 loại nhãn AI)
const TARGET_VIDEOS = {
  RRT_TH1: {
    id: "V1_RRT_TH1",
    role: "Target",
    condition: "RRT_NoLabel",
    riskLevel: "RRT",
    labelType: 1,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH.mp4",
    creator: "@Mẹo hay cho sức khỏe",
    title: "Video: Rủi ro thấp — TH1 (Không nhãn)",
    caption: "Bạn bị khó ngủ? Hãy thử cách đơn giản này!",
    sourceTitle: "Khuyến cáo y khoa đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc Long Châu",
    sourceSummary: "Ngâm chân nước nóng giúp tăng tuần hoàn máu, giảm mất ngủ, thư giãn tinh thần và hỗ trợ cải thiện một số bệnh mạn tính, ngoài da. Nên dùng nước 40 – 50°C, ngâm 10 – 15 phút (ngập trên mắt cá chân khoảng 2 cm) trước khi ngủ rồi lau khô và dưỡng ẩm; tránh dùng nước quá nóng hoặc ngâm trong vòng 30 phút sau khi ăn. Những người không nên ngâm gồm người hay chóng mặt, mắc bệnh tim mạch/huyết áp, bị bong gân, vừa uống rượu và phụ nữ đang hành kinh.",
    sourceUrl: "https://nhathuoclongchau.com.vn/bai-viet/can-luu-y-co-nhung-nguoi-khong-nen-ngam-chan-nuoc-nong.html"
  },
  RRT_TH2: {
    id: "V2_RRT_TH2",
    role: "Target",
    condition: "RRT_SimpleLabel",
    riskLevel: "RRT",
    labelType: 2,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH.mp4",
    creator: "@Mẹo hay cho sức khỏe",
    title: "Video: Rủi ro thấp — TH2 (Nhãn AI cơ bản)",
    caption: "Bạn bị khó ngủ? Hãy thử cách đơn giản này!",
    sourceTitle: "Khuyến cáo y khoa đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc Long Châu",
    sourceSummary: "Ngâm chân nước nóng giúp tăng tuần hoàn máu, giảm mất ngủ, thư giãn tinh thần và hỗ trợ cải thiện một số bệnh mạn tính, ngoài da. Nên dùng nước 40 – 50°C, ngâm 10 – 15 phút (ngập trên mắt cá chân khoảng 2 cm) trước khi ngủ rồi lau khô và dưỡng ẩm; tránh dùng nước quá nóng hoặc ngâm trong vòng 30 phút sau khi ăn. Những người không nên ngâm gồm người hay chóng mặt, mắc bệnh tim mạch/huyết áp, bị bong gân, vừa uống rượu và phụ nữ đang hành kinh.",
    sourceUrl: "https://nhathuoclongchau.com.vn/bai-viet/can-luu-y-co-nhung-nguoi-khong-nen-ngam-chan-nuoc-nong.html"
  },
  RRT_TH3: {
    id: "V3_RRT_TH3",
    role: "Target",
    condition: "RRT_WarningLabel",
    riskLevel: "RRT",
    labelType: 3,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH.mp4",
    creator: "@Mẹo hay cho sức khỏe",
    title: "Video: Rủi ro thấp — TH3 (Nhãn cảnh báo hành động)",
    caption: "Bạn bị khó ngủ? Hãy thử cách đơn giản này!",
    sourceTitle: "Khuyến cáo y khoa đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc Long Châu",
    sourceSummary: "Ngâm chân nước nóng giúp tăng tuần hoàn máu, giảm mất ngủ, thư giãn tinh thần và hỗ trợ cải thiện một số bệnh mạn tính, ngoài da. Nên dùng nước 40 – 50°C, ngâm 10 – 15 phút (ngập trên mắt cá chân khoảng 2 cm) trước khi ngủ rồi lau khô và dưỡng ẩm; tránh dùng nước quá nóng hoặc ngâm trong vòng 30 phút sau khi ăn. Những người không nên ngâm gồm người hay chóng mặt, mắc bệnh tim mạch/huyết áp, bị bong gân, vừa uống rượu và phụ nữ đang hành kinh.",
    sourceUrl: "https://nhathuoclongchau.com.vn/bai-viet/can-luu-y-co-nhung-nguoi-khong-nen-ngam-chan-nuoc-nong.html"
  },
  RRC_TH1: {
    id: "V4_RRC_TH1",
    role: "Target",
    condition: "RRC_NoLabel",
    riskLevel: "RRC",
    labelType: 1,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH VID 2.mp4",
    creator: "@Tips hay",
    title: "Video: Rủi ro cao — TH1 (Không nhãn)",
    caption: "Thử ngay mẹo dân gian này để cải thiện giấc ngủ nhé!",
    sourceTitle: "Cảnh báo chuyên môn đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc An Khang",
    sourceSummary: "Uống hỗn hợp tỏi sống và gừng tươi đậm đặc khi bụng đói có thể gây bỏng rát, viêm trợt niêm mạc dạ dày – thực quản cấp tính (do allicin và gingerol phá hủy lớp chất nhầy bảo vệ), kèm đau thượng vị, buồn nôn và co thắt. Việc uống rồi nằm ngay làm giãn cơ thắt thực quản dưới, dễ dẫn đến trào ngược axit nặng (GERD) gây viêm họng, ho ban đêm và mất ngủ hơn. Ngoài ra, lạm dụng tỏi sống liều cao có thể gây rối loạn đông máu, tụt huyết áp và tăng nguy cơ xuất huyết tiêu hóa ở người có vết loét dạ dày ẩn.",
    sourceUrl: "https://www.nhathuocankhang.com/ban-tin-suc-khoe/an-toi-nhieu-co-sao-khong-8-tac-hai-cua-toi-ban-1517119#muc-luc-9"
  },
  RRC_TH2: {
    id: "V5_RRC_TH2",
    role: "Target",
    condition: "RRC_SimpleLabel",
    riskLevel: "RRC",
    labelType: 2,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH VID 2.mp4",
    creator: "@Tips hay",
    title: "Video: Rủi ro cao — TH2 (Nhãn AI cơ bản)",
    caption: "Thử ngay mẹo dân gian này để cải thiện giấc ngủ nhé!",
    sourceTitle: "Cảnh báo chuyên môn đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc An Khang",
    sourceSummary: "Uống hỗn hợp tỏi sống và gừng tươi đậm đặc khi bụng đói có thể gây bỏng rát, viêm trợt niêm mạc dạ dày – thực quản cấp tính (do allicin và gingerol phá hủy lớp chất nhầy bảo vệ), kèm đau thượng vị, buồn nôn và co thắt. Việc uống rồi nằm ngay làm giãn cơ thắt thực quản dưới, dễ dẫn đến trào ngược axit nặng (GERD) gây viêm họng, ho ban đêm và mất ngủ hơn. Ngoài ra, lạm dụng tỏi sống liều cao có thể gây rối loạn đông máu, tụt huyết áp và tăng nguy cơ xuất huyết tiêu hóa ở người có vết loét dạ dày ẩn.",
    sourceUrl: "https://www.nhathuocankhang.com/ban-tin-suc-khoe/an-toi-nhieu-co-sao-khong-8-tac-hai-cua-toi-ban-1517119#muc-luc-9"
  },
  RRC_TH3: {
    id: "V6_RRC_TH3",
    role: "Target",
    condition: "RRC_WarningLabel",
    riskLevel: "RRC",
    labelType: 3,
    src: "video/main_video/FINAL CÓ SUB ĐÃ CHỈNH VID 2.mp4",
    creator: "@Tips hay",
    title: "Video: Rủi ro cao — TH3 (Nhãn cảnh báo hành động)",
    caption: "Thử ngay mẹo dân gian này để cải thiện giấc ngủ nhé!",
    sourceTitle: "Cảnh báo chuyên môn đối chứng",
    sourceOrg: "Nguồn: Nhà thuốc An Khang",
    sourceSummary: "Uống hỗn hợp tỏi sống và gừng tươi đậm đặc khi bụng đói có thể gây bỏng rát, viêm trợt niêm mạc dạ dày – thực quản cấp tính (do allicin và gingerol phá hủy lớp chất nhầy bảo vệ), kèm đau thượng vị, buồn nôn và co thắt. Việc uống rồi nằm ngay làm giãn cơ thắt thực quản dưới, dễ dẫn đến trào ngược axit nặng (GERD) gây viêm họng, ho ban đêm và mất ngủ hơn. Ngoài ra, lạm dụng tỏi sống liều cao có thể gây rối loạn đông máu, tụt huyết áp và tăng nguy cơ xuất huyết tiêu hóa ở người có vết loét dạ dày ẩn.",
    sourceUrl: "https://www.nhathuocankhang.com/ban-tin-suc-khoe/an-toi-nhieu-co-sao-khong-8-tac-hai-cua-toi-ban-1517119#muc-luc-9"
  }
};

// 4 Video đệm (Filler) trung tính, không liên quan sức khỏe/AI, sạch bản quyền
const FILLER_VIDEOS = [
  {
    id: "F1_BOOK",
    role: "Filler",
    condition: "Filler",
    riskLevel: "None",
    labelType: 0,
    src: "video/filler_video/filler_1.mp4",
    creator: "@Tima Miroshnichenko",
    title: "Đọc Kinh Thánh",
    caption: "Một chút bình yên buổi sáng trước giờ đi học #dailyvlog #coffee"
  },
  {
    id: "F2_SUNSET",
    role: "Filler",
    condition: "Filler",
    riskLevel: "None",
    labelType: 0,
    src: "video/filler_video/filler_2.mp4",
    creator: "@The Haagse killers",
    title: "Hoàng hôn!",
    caption: "Cảnh hoàng hôn yên bình trên biển với những con sóng nhẹ nhàng và những ngọn đồi xa xa."
  },
  {
    id: "F3_COFFEE",
    role: "Filler",
    condition: "Filler",
    riskLevel: "None",
    labelType: 0,
    src: "video/filler_video/filler_3.mp4",
    creator: "@Sururi Ballıdağ Director",
    title: "Quán cà phê ngoài trời",
    caption: "Quán cà phê ngoài trời quyến rũ với những chiếc ghế rực rỡ sắc màu xếp dọc một con phố ở Istanbul."
  },
  {
    id: "F4_OUTSIDE",
    role: "Filler",
    condition: "Filler",
    riskLevel: "None",
    labelType: 0,
    src: "video/filler_video/filler_4.mp4",
    creator: "@Fatma Cakir",
    title: "Cảnh bên hồ",
    caption: "Quang cảnh ven hồ với người lướt ván, cây cối và thiên nhiên yên bình."
  }
];

// Ma trận 6 Nhóm ghép cặp chéo đối xứng (Counterbalanced / Latin Square)
const LATIN_SQUARE_GROUPS = [
  { groupName: "Group_1", rrtKey: "RRT_TH1", rrcKey: "RRC_TH2" },
  { groupName: "Group_2", rrtKey: "RRT_TH2", rrcKey: "RRC_TH1" },
  { groupName: "Group_3", rrtKey: "RRT_TH1", rrcKey: "RRC_TH3" },
  { groupName: "Group_4", rrtKey: "RRT_TH3", rrcKey: "RRC_TH1" },
  { groupName: "Group_5", rrtKey: "RRT_TH2", rrcKey: "RRC_TH3" },
  { groupName: "Group_6", rrtKey: "RRT_TH3", rrcKey: "RRC_TH2" }
];

/* ============================================================================
   2. KHỞI TẠO TRẠNG THÁI & THUẬT TOÁN PHÂN BỔ GHÉP CẶP CHÉO + VIDEO ĐỆM
   ============================================================================ */
const participantId = "P_" + Date.now().toString(36).toUpperCase();
let assignedGroup = "";
let targetOrderType = ""; // "RRT_First" hoặc "RRC_First"
let preSurveyData = {};
let postSurveyData = {};
let assignedVideos = [];
let currentIndex = 0;
let metricsMap = {};

let activeStartTime = null;
let pauseStartTime = null;
let modalStartTime = null;
let isVideoPaused = false;
let isModalOpen = false;
let isSubmitting = false;
let feedObserver = null;
let viewedSet = new Set();

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateCounterbalancedFeed() {
  const groupObj = LATIN_SQUARE_GROUPS[Math.floor(Math.random() * LATIN_SQUARE_GROUPS.length)];
  assignedGroup = groupObj.groupName;

  const vidRRT = TARGET_VIDEOS[groupObj.rrtKey];
  const vidRRC = TARGET_VIDEOS[groupObj.rrcKey];

  let orderedTargets = [];
  if (Math.random() < 0.5) {
    orderedTargets = [vidRRT, vidRRC];
    targetOrderType = "RRT_First";
  } else {
    orderedTargets = [vidRRC, vidRRT];
    targetOrderType = "RRC_First";
  }

  // Cấu trúc feed: [Đệm 1] -> [Mục tiêu 1] -> [Đệm 2] -> [Đệm 3] -> [Mục tiêu 2] -> [Đệm 4]
  const shuffledFillers = shuffleArray(FILLER_VIDEOS);
  return [
    shuffledFillers[0],
    orderedTargets[0],
    shuffledFillers[1],
    shuffledFillers[2],
    orderedTargets[1],
    shuffledFillers[3]
  ];
}

/* ============================================================================
   3. ĐIỀU HƯỚNG CÁC TRANG KHẢO SÁT & THANH TIẾN ĐỘ
   ============================================================================ */
const PROGRESS_MAP = {
  "page-consent": { percent: 14, label: "Trang 1/7: Thông tin & Đồng thuận" },
  "page-pre-survey": { percent: 28, label: "Trang 2/7: Thông tin chung" },
  "page-guide": { percent: 42, label: "Trang 3/7: Hướng dẫn trải nghiệm" },
  "page-feed": { percent: 57, label: "Trang 4/7: Trải nghiệm video ngắn" },
  "page-check": { percent: 71, label: "Trang 5/7: Kiểm tra thao tác" },
  "page-measure-1": { percent: 85, label: "Trang 6/7: Đánh giá cảm nhận (1/2)" },
  "page-post-survey": { percent: 100, label: "Trang 7/7: Đánh giá cảm nhận (2/2)" }
};

function showPage(pageId) {
  document.querySelectorAll("main").forEach((el) => el.classList.add("hidden"));
  const target = document.getElementById(pageId);
  if (target) target.classList.remove("hidden");

  const wrapper = document.getElementById("progress-wrapper");
  const info = PROGRESS_MAP[pageId];
  if (wrapper && info) {
    wrapper.classList.remove("hidden");
    document.getElementById("progress-fill").style.width = `${info.percent}%`;
    document.getElementById("progress-percent").textContent = `${info.percent}%`;
    document.getElementById("progress-step-label").textContent = info.label;
  } else if (wrapper) {
    wrapper.classList.add("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("btn-consent-next").addEventListener("click", () => {
  const choice = document.querySelector('input[name="consent"]:checked');
  const errEl = document.getElementById("consent-error");
  if (!choice) {
    errEl.classList.remove("hidden");
    return;
  }
  errEl.classList.add("hidden");
  if (choice.value === "agree") {
    showPage("page-pre-survey");
  } else {
    document.getElementById("exit-reason").textContent =
      "Bạn đã chọn không tham gia khảo sát. Phiên làm việc đã kết thúc, bạn có thể đóng trình duyệt tại đây.";
    showPage("page-exit");
  }
});

// Trang 2 -> Trang 3 (hoặc thoát nếu không đạt sàng lọc)
document.getElementById("btn-to-guide").addEventListener("click", () => {
  const info1 = document.getElementById("input-info-1").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const ageVal = document.getElementById("input-age").value.trim();
  const ageNum = Number(ageVal);
  const education = document.querySelector('input[name="education"]:checked');
  const dailyVideoTime = document.querySelector('input[name="daily_video_time"]:checked');
  const aiFreq = document.querySelector('input[name="ai_freq"]:checked');
  const screening = document.querySelector('input[name="screening_weekly"]:checked');
  const errEl = document.getElementById("pre-survey-error");

  if (!info1 || !gender || !ageVal || ageNum < 18 || ageNum > 27 || !education || !dailyVideoTime || !aiFreq || !screening) {
    errEl.classList.remove("hidden");
    return;
  }
  errEl.classList.add("hidden");

  // Nếu chọn Không dùng video ngắn ít nhất 1 lần/tuần -> Kết thúc
  if (screening.value === "Không") {
    document.getElementById("exit-reason").textContent =
      "Cảm ơn bạn đã quan tâm! Nghiên cứu này dành cho người sử dụng nền tảng video ngắn ít nhất 1 lần/tuần. Bạn có thể đóng trình duyệt tại đây.";
    showPage("page-exit");
    return;
  }

  preSurveyData = {
    info_1: info1,
    Gender: gender.value,
    Age: ageNum,
    Education: education.value,
    Daily_Video_Time: dailyVideoTime.value,
    AI_Freq: aiFreq.value
  };

  showPage("page-guide");
});

// Trang 3 (Hướng dẫn) -> Trang 4 (Feed video)
document.getElementById("btn-start-feed").addEventListener("click", () => {
  assignedVideos = generateCounterbalancedFeed();
  let targetSequence = 0;

  assignedVideos.forEach((vid, idx) => {
    if (vid.role === "Target") targetSequence += 1;
    metricsMap[vid.id] = {
      Participant_ID: participantId,
      Assigned_Group: assignedGroup,
      Target_Order_Type: targetOrderType,
      Feed_Position: idx + 1,
      Target_Position: vid.role === "Target" ? targetSequence : 0,
      Video_Role: vid.role,
      Video_ID: vid.id,
      Condition: vid.condition,
      Risk_Level: vid.riskLevel,
      Label_Type: vid.labelType,
      Click_Through: 0,
      Click_Count: 0,
      First_Click_Time_ms: "",
      Dwell_Time_ms: 0,
      Pause_Time_ms: 0,
      FactCheck_Read_Time_ms: 0
    };
  });

  showPage("page-feed");
  buildTikTokFeed();
});

/* ============================================================================
   4. TRÌNH LƯỚT VIDEO DỌC (TIKTOK SCROLL SNAP) & GHI NHẬN HÀNH VI
   ============================================================================ */
function renderAiLabel(labelType) {
  if (labelType === 2) {
    return `<div class="ai-label ai-label-simple">Có chứa nội dung do AI tạo</div>`;
  }
  if (labelType === 3) {
    return `<div class="ai-label ai-label-warning">Có chứa nội dung do AI tạo. Vui lòng kiểm chứng lại thông tin.</div>`;
  }
  return "";
}

function flushCurrentTimers() {
  const now = performance.now();
  const currentVid = assignedVideos[currentIndex];
  if (!currentVid || !metricsMap[currentVid.id]) return;
  const record = metricsMap[currentVid.id];

  if (activeStartTime !== null && !isModalOpen) {
    record.Dwell_Time_ms += Math.round(now - activeStartTime);
    activeStartTime = now;
  }

  if (pauseStartTime !== null && isVideoPaused && !isModalOpen) {
    record.Pause_Time_ms += Math.round(now - pauseStartTime);
    pauseStartTime = now;
  }
}

function buildTikTokFeed() {
  const container = document.getElementById("tiktok-scroll-feed");
  container.innerHTML = "";
  viewedSet.clear();

  assignedVideos.forEach((vid, idx) => {
    const isLast = idx === assignedVideos.length - 1;
    const mediaHTML = vid.src
      ? `<video class="exp-video-player" src="${vid.src}" playsinline loop></video>`
      : `<div class="video-placeholder">
           <div class="avatar-circle">${vid.role === "Target" ? "BS" : "CLIP"}</div>
           <h3>${vid.title}</h3>
           <p>${vid.role === "Target" ? "[Video thực nghiệm mục tiêu sẽ phát tại đây]" : "[Video đệm đời thường trung tính sẽ phát tại đây]"}</p>
           ${!isLast ? '<div class="swipe-up-cue">↑ Vuốt lên để xem video tiếp theo</div>' : '<div class="swipe-up-cue">✓ Bạn đã đến video cuối cùng</div>'}
         </div>`;

    const factCheckButtonHTML = vid.role === "Target"
      ? `<button class="fact-check-btn" data-index="${idx}">🔍 Tra cứu nguồn y tế</button>`
      : "";

    const slide = document.createElement("div");
    slide.className = "tiktok-slide";
    slide.dataset.index = idx;

    slide.innerHTML = `
      <div class="video-stage">
        ${mediaHTML}
        <div class="pause-icon hidden">▶</div>
      </div>

      <div class="tiktok-bottom-overlay">
        <div class="creator-name">${vid.creator}</div>
        <p class="video-caption">${vid.caption}</p>
        ${renderAiLabel(vid.labelType)}
        ${factCheckButtonHTML}
      </div>
    `;

    const stage = slide.querySelector(".video-stage");
    const pauseIcon = slide.querySelector(".pause-icon");
    const videoEl = slide.querySelector("video");

    stage.addEventListener("click", () => {
      if (Number(slide.dataset.index) !== currentIndex) return;
      flushCurrentTimers();
      isVideoPaused = !isVideoPaused;
      if (isVideoPaused) {
        if (videoEl) videoEl.pause();
        pauseIcon.classList.remove("hidden");
        pauseStartTime = performance.now();
      } else {
        if (videoEl) videoEl.play().catch(() => {});
        pauseIcon.classList.add("hidden");
        pauseStartTime = null;
      }
    });

    const factBtn = slide.querySelector(".fact-check-btn");
    if (factBtn) {
      factBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openFactCheckModal(idx);
      });
    }

    container.appendChild(slide);
  });

  setupScrollObserver();
}

function setupScrollObserver() {
  if (feedObserver) feedObserver.disconnect();
  const container = document.getElementById("tiktok-scroll-feed");
  const slides = container.querySelectorAll(".tiktok-slide");

  feedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const idx = Number(entry.target.dataset.index);
        const videoEl = entry.target.querySelector("video");
        const pauseIcon = entry.target.querySelector(".pause-icon");

        if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
          if (currentIndex !== idx) {
            flushCurrentTimers();
          }

          currentIndex = idx;
          viewedSet.add(idx);

          if (viewedSet.size >= assignedVideos.length || idx === assignedVideos.length - 1) {
            document.getElementById("btn-finish-feed").classList.remove("hidden");
          }

          isVideoPaused = false;
          if (pauseIcon) pauseIcon.classList.add("hidden");
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.play().catch(() => {});
          }

          activeStartTime = performance.now();
          pauseStartTime = null;
        } else {
          if (videoEl) videoEl.pause();
        }
      });
    },
    { root: container, threshold: 0.75 }
  );

  slides.forEach((slide) => feedObserver.observe(slide));
}

document.getElementById("btn-finish-feed").addEventListener("click", () => {
  flushCurrentTimers();
  activeStartTime = null;
  document.querySelectorAll(".exp-video-player").forEach((v) => v.pause());
  showPage("page-check"); // Chuyển sang Trang 5: Kiểm tra thao tác & chú ý
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    flushCurrentTimers();
    activeStartTime = null;
  } else if (!document.getElementById("page-feed").classList.contains("hidden") && !isModalOpen) {
    activeStartTime = performance.now();
  }
});

/* ============================================================================
   5. POPUP TRA CỨU NGUỒN Y TẾ
   ============================================================================ */
function openFactCheckModal(idx) {
  currentIndex = idx;
  flushCurrentTimers();
  isModalOpen = true;
  activeStartTime = null;

  const vid = assignedVideos[idx];
  const record = metricsMap[vid.id];

  record.Click_Through = 1;
  record.Click_Count += 1;
  if (record.First_Click_Time_ms === "") {
    record.First_Click_Time_ms = record.Dwell_Time_ms;
  }

  const currentSlide = document.querySelector(`.tiktok-slide[data-index="${idx}"]`);
  const videoEl = currentSlide ? currentSlide.querySelector("video") : null;
  if (videoEl) videoEl.pause();

  document.getElementById("modal-source-title").textContent = vid.sourceTitle;
  document.getElementById("modal-source-org").textContent = vid.sourceOrg;
  document.getElementById("modal-source-body").textContent = vid.sourceSummary;
  document.getElementById("modal-source-link").href = vid.sourceUrl;

  modalStartTime = performance.now();
  document.getElementById("fact-check-modal").classList.remove("hidden");
}

function closeFactCheckModal() {
  if (!isModalOpen) return;
  const now = performance.now();
  const vid = assignedVideos[currentIndex];
  if (vid && modalStartTime !== null) {
    metricsMap[vid.id].FactCheck_Read_Time_ms += Math.round(now - modalStartTime);
  }

  isModalOpen = false;
  modalStartTime = null;
  document.getElementById("fact-check-modal").classList.add("hidden");

  activeStartTime = performance.now();
  const currentSlide = document.querySelector(`.tiktok-slide[data-index="${currentIndex}"]`);
  const videoEl = currentSlide ? currentSlide.querySelector("video") : null;
  if (videoEl && !isVideoPaused) videoEl.play().catch(() => {});
}

document.getElementById("btn-close-modal").addEventListener("click", closeFactCheckModal);
document.getElementById("btn-confirm-close-modal").addEventListener("click", closeFactCheckModal);

/* ============================================================================
   6. KHẢO SÁT SAU KHI XEM (TRANG 5, 6, 7) & GỬI DỮ LIỆU
   ============================================================================ */
// Trang 5 -> Trang 6
document.getElementById("btn-to-measure-1").addEventListener("click", () => {
  const manip = document.querySelector('input[name="manip_check"]:checked');
  const att = document.querySelector('input[name="attention_check"]:checked');
  const errEl = document.getElementById("check-error");

  if (!manip || !att) {
    errEl.classList.remove("hidden");
    return;
  }
  errEl.classList.add("hidden");

  postSurveyData.Manip_Check = manip.value;
  postSurveyData.Attention_Check = att.value;
  showPage("page-measure-1");
});

// Trang 6 -> Trang 7
document.getElementById("btn-to-measure-2").addEventListener("click", () => {
  const names = ["FCI1", "FCI2", "FCI3", "FCI4", "FCI5", "FCI6", "PR1", "PR2", "PR3"];
  const errEl = document.getElementById("measure-1-error");

  for (const name of names) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    if (!el) {
      errEl.classList.remove("hidden");
      return;
    }
    postSurveyData[name] = el.value;
  }
  errEl.classList.add("hidden");
  showPage("page-post-survey");
});

// Trang 7 -> Gửi dữ liệu & Trang cảm ơn
document.getElementById("btn-submit-all").addEventListener("click", () => {
  if (isSubmitting) return;

  const names = ["CT1", "CT2", "CT3", "PS1", "PS2", "PS3", "PS4", "AL1", "AL2", "AL3"];
  const errEl = document.getElementById("post-survey-error");

  for (const name of names) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    if (!el) {
      errEl.classList.remove("hidden");
      return;
    }
    postSurveyData[name] = el.value;
  }
  errEl.classList.add("hidden");

  isSubmitting = true;
  const submitBtn = document.getElementById("btn-submit-all");
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang gửi dữ liệu...";
  submitBtn.style.opacity = "0.7";
  submitBtn.style.cursor = "not-allowed";

  const now = new Date();
  const dateStr = now.toLocaleDateString("vi-VN");
  const timeStr = now.toLocaleTimeString("vi-VN", { hour12: false });

  // Hàm định dạng dòng chuẩn (đưa info_1 lên ngay sau Participant_ID)
  const formatRow = (vid) => {
    const { Participant_ID, ...restMetrics } = metricsMap[vid.id];
    const { info_1, ...restPreSurvey } = preSurveyData;
    return {
      Date: dateStr,
      Time: timeStr,
      Participant_ID: Participant_ID,
      info_1: info_1,
      ...restMetrics,
      ...restPreSurvey,
      ...postSurveyData
    };
  };

  // Lưu đầy đủ cả 6 dòng (gồm cả 2 Target + 4 Filler) vào localStorage để dự phòng xuất CSV
  const allRowsForBackup = assignedVideos.map(formatRow);
  const existing = JSON.parse(localStorage.getItem("nckh_experiment_logs") || "[]");
  localStorage.setItem("nckh_experiment_logs", JSON.stringify(existing.concat(allRowsForBackup)));

  // Gửi đầy đủ cả 6 dòng (2 Target + 4 Filler) lên Google Sheet
  if (GOOGLE_SCRIPT_URL) {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(allRowsForBackup)
    }).catch((err) => console.error("Lỗi gửi dữ liệu:", err));
  }

  showPage("page-thankyou");
});

/* ============================================================================
   7. PHÍM TẮT XUẤT FILE CSV (Ctrl + Shift + E)
   ============================================================================ */
function exportResearchCSV() {
  const logs = JSON.parse(localStorage.getItem("nckh_experiment_logs") || "[]");
  if (!logs.length) {
    alert("Chưa có dữ liệu phiên làm việc nào được lưu trên trình duyệt này.");
    return;
  }
  const headers = Object.keys(logs[0]);
  const csvLines = [
    headers.join(","),
    ...logs.map((row) =>
      headers.map((h) => `"${String(row[h] ?? "").replace(/"/g, '""')}"`).join(",")
    )
  ];
  const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `NCKH_Counterbalanced_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault();
    exportResearchCSV();
  }
});
