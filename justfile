deploy_dir := "/var/www/static/every-day-calendar"

up:
    devenv up

deploy:
    bun install --frozen-lockfile
    bun test
    bun run build
    ssh nixstinger 'test -d {{deploy_dir}} || sudo install -d -o "$(id -un)" {{deploy_dir}}'
    rsync -av --delay-updates build/ nixstinger:{{deploy_dir}}/
