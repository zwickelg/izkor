import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import { Box, Typography } from "@mui/material";
import styles from "./Prayers.module.css";

const PrayerEnd: React.FC = () => {
  const formData = useSelector((state: RootState) => state.izkor);
  const isSephardic = formData.version === "sephardic";

  return (
    <Box
      sx={{
        py: 6,
        px: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
      }}
    >
      <p className={styles.instructions}>
        {formData.firstName} {formData.lastName}
      </p>

      <Typography
        variant="h4"
        sx={{
          fontFamily: "FrankRuehl, sans-serif",
          fontWeight: "normal",
          mb: 4,
          letterSpacing: 2,
          fontSize: "3rem",
        }}
      >
        תנצב"ה
      </Typography>

      <Box sx={{ mt: 2 }}>
        <img
          src={`${process.env.PUBLIC_URL}/images/Izkor.png`}
          alt="יזכור"
          style={{
            maxWidth: "200px",
            borderRadius: "50%",
            filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.3))",
          }}
        />
      </Box>

      <Typography
        component="p"
        sx={{
          mt: 6,
          mb: 12, // keep clear of the floating navigation bar on /page2
          fontFamily: "Assistant, sans-serif",
          fontSize: "0.8rem",
          opacity: 0.6,
          textAlign: "center",
          "& a": { color: "inherit" },
        }}
      >
        מקורות הנוסח: תהילים –{" "}
        <a
          href="https://he.wikisource.org/wiki/%D7%9E%D7%A7%D7%A8%D7%90_%D7%A2%D7%9C_%D7%A4%D7%99_%D7%94%D7%9E%D7%A1%D7%95%D7%A8%D7%94"
          target="_blank"
          rel="noopener noreferrer"
        >
          מקרא על פי המסורה
        </a>
        ;{" "}
        <a
          href="https://he.wikisource.org/wiki/%D7%A7%D7%93%D7%99%D7%A9_%D7%99%D7%AA%D7%95%D7%9D"
          target="_blank"
          rel="noopener noreferrer"
        >
          קדיש יתום
        </a>
        {!isSephardic && (
          <>
            {" "}
            ו
            <a
              href="https://he.wikisource.org/wiki/%D7%90%D7%9C_%D7%9E%D7%9C%D7%90_%D7%A8%D7%97%D7%9E%D7%99%D7%9D"
              target="_blank"
              rel="noopener noreferrer"
            >
              אל מלא רחמים
            </a>
          </>
        )}{" "}
        – ויקיטקסט, ברישיון{" "}
        <a
          href="https://creativecommons.org/licenses/by-sa/4.0/deed.he"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY-SA 4.0
        </a>
        {isSephardic ? (
          <>
            ; השכבה –{" "}
            <a
              href="https://www.sefaria.org/Siddur_Edot_HaMizrach%2C_Fast_Days_and_Mourning%2C_Mourning"
              target="_blank"
              rel="noopener noreferrer"
            >
              ספריא
            </a>
            , CC0.
          </>
        ) : (
          "."
        )}
      </Typography>
    </Box>
  );
};

export default PrayerEnd;
