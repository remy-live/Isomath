package fr.remy.isomacro;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

/* IsoMacro dans une WebView : le jeu est le fichier assets/index.html (dist/isomacro.html), joué hors ligne.
   La partie et le rapport de remarques sont dans le stockage de la WebView (localStorage). */
public class MainActivity extends Activity {
  private WebView web;
  private long lastBack;

  /* ce que le jeu peut demander à l'appli : window.IsoApp */
  private final class Bridge {
    /* la feuille de partage du téléphone, pour envoyer le rapport de remarques (message, courriel…) */
    @JavascriptInterface
    public void share(String text) {
      Intent send = new Intent(Intent.ACTION_SEND);
      send.setType("text/plain");
      send.putExtra(Intent.EXTRA_SUBJECT, "IsoMacro — rapport de test");
      send.putExtra(Intent.EXTRA_TEXT, text);
      startActivity(Intent.createChooser(send, "Envoyer le rapport"));
    }
  }

  @Override
  protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    web = new WebView(this);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    web.setWebViewClient(new WebViewClient());
    web.setWebChromeClient(new WebChromeClient());
    web.addJavascriptInterface(new Bridge(), "IsoApp");
    setContentView(web);
    web.loadUrl("file:///android_asset/index.html");
  }

  /* plein écran : les barres du système ne reviennent que d'un glissement */
  @Override
  public void onWindowFocusChanged(boolean focus) {
    super.onWindowFocusChanged(focus);
    if (focus) web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
      | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
  }

  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }

  /* Retour : deux appuis pour quitter (un seul fermerait le jeu par mégarde) */
  @Override
  public void onBackPressed() {
    long now = System.currentTimeMillis();
    if (now - lastBack < 2000) { super.onBackPressed(); return; }
    lastBack = now;
    Toast.makeText(this, "Appuie encore une fois pour quitter", Toast.LENGTH_SHORT).show();
  }
}
