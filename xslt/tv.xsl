<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes" doctype-system="about:legacy-compat"/>

  <!-- ключ для группировки передач по дате (метод Мюнха) -->
  <xsl:key name="by-date" match="Event" use="normalize-space(Date)"/>

  <xsl:template match="/TVGrid">
    <html lang="ru">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Телепрограмма (XSLT)</title>
        <link rel="stylesheet" href="style.css"/>
      </head>
      <body>
        <div class="bar">ТЕЛЕПРОГРАММА</div>
        <p class="hint">Наведите курсор на дату, чтобы увидеть передачи.</p>
        <main class="guide">
          <ul class="days">
            <!-- по одной записи на каждую уникальную дату -->
            <xsl:for-each select="Event[generate-id() = generate-id(key('by-date', normalize-space(Date))[1])]">
              <xsl:sort select="normalize-space(Date)"/>
              <xsl:variable name="d" select="normalize-space(Date)"/>
              <li class="day">
                <span class="date" tabindex="0">
                  <xsl:value-of select="concat(substring($d,9,2),'.',substring($d,6,2),'.',substring($d,1,4))"/>
                </span>
                <ul class="programs">
                  <xsl:for-each select="key('by-date', $d)">
                    <xsl:sort select="normalize-space(Start)"/>
                    <li>
                      <time><xsl:value-of select="substring(normalize-space(Start),1,5)"/></time>
                      <span class="title">
                        <xsl:attribute name="title"><xsl:value-of select="normalize-space(Info)"/></xsl:attribute>
                        <xsl:value-of select="normalize-space(Title)"/>
                      </span>
                    </li>
                  </xsl:for-each>
                </ul>
              </li>
            </xsl:for-each>
          </ul>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
