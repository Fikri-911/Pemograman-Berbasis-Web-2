new Vue({
  el: "#app",

  data() {
    return {
      ...dummyData.data,

      searchDO: "",

      form: {
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
      },

      pesan: "",
    };
  },

  computed: {
    nomorDO() {
      let total = Object.keys(this.tracking || {}).length + 1;

      let tahun = new Date().getFullYear();

      return `DO${tahun}-${String(total).padStart(3, "0")}`;
    },

    paketDipilih() {
      return this.paket?.find((x) => x.kode === this.form.paket);
    },
  },

  methods: {
    tambahDO() {
      if (
        !this.form.nim ||
        !this.form.nama ||
        !this.form.ekspedisi ||
        !this.form.paket
      ) {
        this.pesan = "Lengkapi seluruh form.";
        return;
      }

      const doBaru = this.nomorDO;

      this.$set(this.tracking, doBaru, {
        nim: this.form.nim,
        nama: this.form.nama,
        status: "Diproses",
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: this.form.tanggalKirim,
        paket: this.form.paket,

        total: this.paketDipilih ? this.paketDipilih.harga : 0,

        perjalanan: [
          {
            waktu: new Date().toLocaleString(),
            keterangan: "DO berhasil dibuat",
          },
        ],
      });

      this.searchDO = doBaru;

      this.form = {
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
      };

      this.pesan = "";
    },
  },
});
