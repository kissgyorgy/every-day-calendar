{ pkgs, ... }:
{
  packages = with pkgs; [ git just openssh rsync ];

  languages.javascript = {
    enable = true;
    nodejs.enable = false;
    lsp.enable = false;
    bun.enable = true;
    bun.install.enable = true;
  };

  processes.web.exec = "bun run dev";

  git-hooks.hooks = {
    check-added-large-files.enable = true;
    check-json.enable = true;
    check-toml.enable = true;
    check-yaml.enable = true;
    trim-trailing-whitespace = {
      enable = true;
      excludes = [ ".*.md$" ];
    };
    end-of-file-fixer.enable = true;
  };
}
