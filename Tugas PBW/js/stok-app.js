new Vue({
  el: "#app",

  data() {
    return {
      ...dummyData.data,

      filterUpbjj: "",
      filterKategori: "",
      hanyaWarning: false,
      sortData: "",

      form: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
      },

      pesan: "",
    };
  },

  computed: {
    hasilFilter() {
      let data = [...this.stok];

      if (this.filterUpbjj) {
        data = data.filter((x) => x.upbjj === this.filterUpbjj);
      }

      if (this.filterKategori) {
        data = data.filter((x) => x.kategori === this.filterKategori);
      }

      if (this.hanyaWarning) {
        data = data.filter((x) => x.qty < x.safety || x.qty === 0);
      }

      return data;
    },
  },

  methods: {
    resetFilter() {
      this.filterUpbjj = "";
      this.filterKategori = "";
      this.hanyaWarning = false;
      this.sortData = "";
    },

    tambahData() {
      if (!this.form.kode || !this.form.judul) {
        this.pesan = "Lengkapi data.";

        return;
      }

      this.stok.push({
        kode: this.form.kode,
        judul: this.form.judul,
        kategori: this.form.kategori,
        upbjj: this.form.upbjj,
        lokasiRak: this.form.lokasiRak,
        harga: this.form.harga,
        qty: this.form.qty,
        safety: this.form.safety,
        catatanHTML: "<i>Data baru</i>",
      });

      this.form = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
      };

      this.pesan = "";
    },
  },
});
