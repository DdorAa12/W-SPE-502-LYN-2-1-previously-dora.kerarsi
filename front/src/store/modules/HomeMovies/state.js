const state = {
    Profiles: [],

    Movies: [],
    Categories: [],

    ActualProfile: JSON.parse(window.localStorage['actual_profile'] || null)
}


state.Movies = {
    "Main":  { name: "Narcos", description: "Cette série de gangsters inspirée de l'histoire du célèbre narcotrafiquant de Medellín raconte la guerre sanglante des cartels en Colombie.", video: ""},

    "List": [
        { id: 1, name: "Creed", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABdSmxXk3YMPgWFgEyTQDykaaHNjHHwQpgElAeam7DCFjH2x2aR4G4S_S0WRJT5Pnyh3DU0ZW9CVGc9eEmHXlMSBhISYnlMsQRPfjRuOEL1rzEctliTjnqH9McljA1aAedIhoSpcMVOinPIPYnC85l_sKi5N9nIo1jDg.webp?r=eb0"},
        { id: 2, name: "Fast&Furious", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABQ4ZnuPfAV1F8rFJPFOsCQ9klCfHMdOG1_c5IOoD_WHnvsaD3X5dnZlhGs3Au_uwF9xheRqnUQj2OMM8N6UcKwPQb__RR9RqEyRt05DB3QcdExzVN9EpDuDBeT05W_FKzjJcKNMoO8MN9TWmRQuwI3RWC_QhzsnNxf0.webp?r=87c" },
        { id: 3, name: "H", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABcwGOOpuX59asNz8dcBZSF1T2_Zc-t1gbMRbYx7JvnKJRwOK_afXwxByMd_dYAkFIRW7MsJ18-__w6M_QUAQxGvh--L0z2vAm38.webp?r=8f6" },
        { id: 4, name: "TopBoy", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABdMAaySHHkn1u-RCfr1_-r3yK9UCG4hedD_DDNRO7tEK8ESJsZ7wdIpYjmJGRXQQn90phoqNIzLQ6ExtZxMy6ukFL_uWpQrqJDa7vuSLSphXFOzgueIf0bAYJq6x0O8SirNr.jpg?r=abd" },
        { id: 5, name: "Formula1", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABeLnZP_yCadQ71AaI33t4JdJeSFgtY4QhmHMEPeyXZ0LdkjGswwca4OaX1l4hum6ORtlAH9fDP36H3oMizTPvfXoci0yAdb9y9SqKTu7NSkYms9paLvGgGiRbBYB4H8SnCumiWsRcrEZZNS88Dft5l5h2DnrIPwp8p6zm66c76VKiqrKzHcM_m2pxqUHPqDCU78myx_fuekK7HNHQQUVA7E-b5lr5Y-oP0UWp9EUcXs_O_Ru3ccca_sc_VHrpVqz9s0c0fOU_tAq-3yL5W-o63D_J4KKofdxTlAi7-mlFvW3Ty6auCZtoyzjgBMWUnp9n7YVlmcO2o6-vmqQxPIMSipctB78z2Zs99eJL_cH2YiiyNCR4f32.jpg?r=c28" },
        { id: 6, name: "Fauda", categorie: 1, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABUUA-JLVrk2PmF67UjBmMDMykBa-RaOBQS4W3mlP-HiOHgBhlIQq8pZH68ia-K0haKRtvLYyxshM5t49uEcDPL_OsYKbp7mc2y59H-4LEwzxuai_idEXhzjvdP9nU46lnicl.jpg?r=c30" },

        { id: 7, name: "Chouf", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABdimnnbaCPk1xigHaCza6Z7bz6rBb4jZnNaT6FMN6azKwmuNC8WNyPeJ1Y6FDQ2jCK8D4I70Xc7oPWK0-Uv4FQpM012yN9Ib_9I.webp?r=7d7" },
        { id: 8, name: "Premieres Vacances", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABSnR0aV1z0oMi2wFpwZn8aZNDT_je87kbGpoqMVMcRLtkmjptCwh8zBMnTgQZaVRPkzWO3msfZLzB0CoqZ2bb7OzaFOfhrYnbkM.webp?r=9ad" },
        { id: 9, name: "Carbone", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABd6C2l5OH-FeD6yB13ajp72HSkzASUgncwjCZ0Uzyz9m9ljOb-LfsA9gF40oJkfGZedFKqpACvwQKD0YI--qJdH3V7KI0bn4YFQ.webp?r=418" },
        { id: 10, name: "sans repit", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABUkc5OLamCpiPaUicx5_SYb1qBRbsshdVPPobuc6vfTrFxh9oJUw0M2p6HhBTuDpteNEYHeo6oKJdJErDX4MfuffBAam6Rt56Y1CKh8JAkJ7aQxo9qPPJTi-14KPShqdvHSy.jpg?r=1d8" },
        { id: 11, name: "Banlieusards", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABacORg49b_2I7SHo-a-L4RiYoe_mVJDa3y6MZwOUOZ_ZZ5Gby7S0cGwdAfgVcQ2_X7lXJqiZXvHxlV9O2NIRC_v-PXHmmZvnE--zSZ3arTOl3DwW-I-R-pO0gzeqhxzSmOhv.jpg?r=3c7" },
        { id: 12, name: "Balle perdue", categorie: 2, img: "https://occ-0-7189-55.1.nflxso.net/dnm/api/v6/6gmvu2hxdfnQ55LZZjyzYR4kzGk/AAAABeKUK44H7Iv0kART4PST6jpWHXyx0v6jKmAeDO8EcKTETtkV9lv19zzjcWS4HutEmc0r2mH_xV2Ua3sT6cfUVsYsnU-wlUPvcBN60vVZux2uLURWssy6tS0RZGq1IuFjRxGh.jpg?r=2cd" },
    ]
}

state.Categories = [
    { id: 1, name: "Tendances actuelles"},
    { id: 2, name: "Films français"}
]

state.Profiles = [
    { id: 1, name: "Cyprien", myList: [1, 7, 2, 6]},
    { id: 2, name: "Web@cadémie", myList: [8, 3, 4, 12]}
]

export default state