class Component extends DCLogic {
constructor(props) { super(props); this.state = { open: '', top: 24 }; }
renderVals() {
const info = {"probi28": {"n": "Probi 28", "group": "Tiêu hóa, đề kháng", "img": "images/probi28.webp", "hasImg": true, "fit": "contain", "pad": "36px", "bg": "linear-gradient(160deg, #F1FAEF, #D9F0DA)", "tp": "Bacillus clausii, Bacillus subtilis", "hasTp": true, "cd": "Bổ sung lợi khuẩn, giúp phục hồi hệ vi sinh sau khi dùng kháng sinh, hỗ trợ tiêu hóa và sức đề kháng.", "du": "Lắc kỹ, cho uống trực tiếp hoặc trộn thức ăn, sữa, nước, liên tục 3-5 ngày. Mèo: nửa ống mỗi ngày. Chó nhỏ: nửa ống, 2 lần mỗi ngày. Chó trên 20 kg: 1 ống, 2 lần mỗi ngày.", "lu": "Bảo quản nơi khô thoáng, dưới 30°C, tránh ánh sáng.", "has0": true, "l0": "Hộp 10 ống", "p0": "115.000đ", "h0": "https://s.shopee.vn/6VQQ8n6tvv", "has1": false, "l1": "", "p1": "", "h1": "", "has2": false, "l2": "", "p2": "", "h2": "", "flt": "brightness(1.12)"}, "calcilite": {"n": "Calci Tab Lite", "group": "Xương khớp, bù nước", "img": "images/calcilite.webp", "hasImg": true, "fit": "contain", "pad": "36px", "bg": "linear-gradient(160deg, #FFF1E4, #FCDCC2)", "tp": "Canxi, phốt pho, magie, vitamin D3", "hasTp": true, "cd": "Bổ sung canxi và phốt pho cho xương, răng, giúp ngăn còi xương.", "du": "Cho ăn trực tiếp hoặc trộn thức ăn, 1 viên cho 5 kg thể trọng, mỗi ngày hoặc cách ngày, trong 30 ngày.", "lu": "Không quá 4 viên mỗi ngày. Bé có bệnh thận hoặc tim cần hỏi bác sĩ thú y trước.", "has0": true, "l0": "Hộp 6 viên", "p0": "47.900đ", "h0": "https://s.shopee.vn/5LESkeBLIi", "has1": false, "l1": "", "p1": "", "h1": "", "has2": false, "l2": "", "p2": "", "h2": "", "flt": "brightness(1.12)"}, "docalyte": {"n": "Docalyte", "group": "Xương khớp, bù nước", "img": "images/docalyte.webp", "hasImg": true, "fit": "contain", "pad": "36px", "bg": "linear-gradient(160deg, #FFF1E4, #FCDCC2)", "tp": "Glucose, muối khoáng, glycine, acid citric", "hasTp": true, "cd": "Bù nước và điện giải khi bé tiêu chảy, đi xa, vận động nhiều hoặc nắng nóng.", "du": "Hòa 1 gói với 100 ml nước, cho uống 2-3 lần mỗi ngày. Mèo và chó dưới 5 kg: 1 gói mỗi lần. 5-10 kg: 2 gói. 11-20 kg: 4 gói. Trên 20 kg: 8 gói.", "lu": "Pha xong chỉ dùng trong ngày. Bé đang nôn hoặc lừ đừ cần đi khám.", "has0": true, "l0": "Gói 3,3g", "p0": "32.000đ", "h0": "https://s.shopee.vn/8fUuilyeXY", "has1": false, "l1": "", "p1": "", "h1": "", "has2": false, "l2": "", "p2": "", "h2": "", "flt": "brightness(1.12)"}, "deorant": {"n": "Deorant Shampoo", "group": "Tắm rửa, vệ sinh", "img": "images/deorant.webp", "hasImg": true, "fit": "contain", "pad": "36px", "bg": "linear-gradient(160deg, #FFF1E4, #FCDCC2)", "tp": "Chất làm sạch, chất tạo bọt, glycerol", "hasTp": true, "cd": "Khử mùi hôi lông, giảm rụng lông, giữ ẩm da, giúp lông thơm mượt.", "du": "Làm ướt lông, thoa trực tiếp hoặc pha loãng, xoa cho lên bọt rồi xả sạch. Dùng 2-3 lần mỗi tuần.", "lu": "Tránh dính vào mắt, mũi.", "has0": true, "l0": "Chai 390ml", "p0": "86.000đ", "h0": "https://s.shopee.vn/40j4U4JzrE", "has1": false, "l1": "", "p1": "", "h1": "", "has2": false, "l2": "", "p2": "", "h2": "", "flt": "brightness(1.12)"}};
const open = {}, key = {};
const pick = (k, el) => {
const page = el.closest('[data-page]');
const zoom = page ? (page.getBoundingClientRect().height / page.offsetHeight || 1) : 1;
const y = page ? (el.getBoundingClientRect().top - page.getBoundingClientRect().top) / zoom : 24;
const max = page ? page.offsetHeight - 1000 : y;
this.setState({ open: k, top: Math.max(24, Math.min(y - 80, max)) });
setTimeout(() => { const b = document.getElementById('dong-chi-tiet'); if (b) b.focus({ preventScroll: true }); }, 60);
};
Object.keys(info).forEach((k) => {
open[k] = (e) => pick(k, e.currentTarget);
key[k] = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(k, e.currentTarget); } };
});
const shut = () => this.setState({ open: '' });
const cur = (this.state || {}).open || '';
const detail = { open, key, isOpen: !!info[cur], d: info[cur] || {}, top: ((this.state || {}).top || 24) + 'px', close: shut, esc: (e) => { if (e.key === 'Escape') shut(); } };
const go = {};
["tieu_hoa", "dinh_duong", "xuong_nuoc", "ve_sinh", "ve_giun", "da", "ho_mui", "thuoc_uong", "ke_don", "ga_chim"].forEach((k) => { go[k] = () => { try { localStorage.setItem('vmd-nhom', k + '|' + Date.now()); } catch (err) { /* bo qua */ } }; });
return { ...detail, go };
}
}
chay(Component);
